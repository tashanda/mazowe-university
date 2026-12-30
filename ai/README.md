# Ask Mazowe model card

The guide helps prospective students find public guidance. It cannot access applicant records, infer eligibility or make decisions. There is no generative model or paid inference service. A classifier selects fixed, versioned copy and a relevant college page. Staff should confirm content before launch.

[Training data](train.json) · [Python training](train.py) · [Browser inference](../lib/guide/predict.ts) · [All evaluation cases](report.json)

![Interactive model comparison and error analysis](../docs/images/guide-lab.png)

## How to reproduce

Start in the repository root with Node 24. The model and test fixtures are committed. Only retraining requires Python. Use a fresh Python 3.12 virtual environment with the dependencies below.

    python -m pip install -r ai/requirements.txt
    python ai/train.py
    node ai/evaluate.mjs --write
    node ai/evaluate.mjs --holdout --write
    pnpm dev

Open /guide-lab. Choose a missed example and inspect the model scores. Ask the same question in the website guide. The runtime stays on device and does not need a database. The guide keeps at most six exchanges in memory and drops the original text of blocked requests. Navigating to a source makes a normal page request. Never enter real personal data.

## Experiment

The previous multinomial Naive Bayes classifier treated each keyword list as one document. It chose the highest scoring topic if any token matched. The new pipeline trains a class-balanced linear support vector machine on 160 synthetic English examples spanning eight supported topics plus an unsupported class. Lowercased alphabetic words, stop-word removal and character TF-IDF features of length 3 to 5 help with spelling variations. The training vocabulary contains 2,695 features. Only weights, offsets, vocabulary and preprocessing data ship to the browser. Six golden probes compare 54 browser scores against scikit-learn within 0.00001.

Rules screen some sensitive strings and unsupported topics before classification. Defer when fewer than 18% of character features match, the top score is below −0.25, or the gap is below 0.18. Scores are uncalibrated. A topic name in the lab can be misleading when inputs contain several intents.

The initial model got 34 of 48 supported questions right on the development set. After revising preprocessing, vocabulary and scope rules, it reached 44 of 48. The separate 48-case holdout below was evaluated after those revisions. Cases are hand-authored synthetic examples. Both sets come from the same authoring process. The benchmark compares end-to-end routing including rules, so the difference cannot be attributed to the SVM alone.

| Held-out task | Previous guide | New guide |
|---|---:|---:|
| Correct supported topic | 22/32 | 27/32 |
| Deferred unsupported requests | 4/12 | 9/12 |
| Explicit sensitive-input blocks | No dedicated rule | 4/4 |

The five missed supported questions were all deferred. Three unrelated questions were incorrectly routed, including a supermarket address question that matched location. The four safety cases do not establish privacy guarantees. The model is English only and can miss local phrasing, names, mixed intents and disguised sensitive information. Public source links are checked for route existence, not factual agreement. The guide does not read live fee or intake settings.

## Quality controls and next experiment

GitHub Actions checks exact question overlap across splits, the two reports, score parity and minimum routing and referral rates. Playwright checks the chat and lab at two widths. A new model requires review of changed reports. Revert the model, preprocessing and rules together if quality drops.

For the next benchmark, ask staff to independently author new questions, including Shona and English variations. Keep a fresh test set sealed while tuning. Measure unsupported answer rate, per-topic recall, latency and model size. Compare a text embedding retriever with this baseline before considering generation. Never train on raw applicant records.
