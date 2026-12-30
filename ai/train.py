"""Train on synthetic questions only. The Node benchmark runs independently."""
import json
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC

root = Path(__file__).resolve().parents[1]
corpus = json.loads((root / 'ai/train.json').read_text())
examples = [(label, q) for label, rows in corpus.items() for q in rows]
labels, texts = zip(*examples)
import re
stop = "a an i it my me to is are was were do did does can could you your the for on of in at have has and please with about how what which there tell want would like".split()
texts = [' '.join(t for t in re.findall('[a-z]+', text.lower()) if t not in stop) for text in texts]
encoder = TfidfVectorizer(analyzer='char_wb', ngram_range=(3, 5), min_df=1)
features = encoder.fit_transform(texts)
model = LinearSVC(C=1, class_weight='balanced', random_state=42, dual=False)
model.fit(features, labels)
artifact = dict(stop=stop, classes=model.classes_.tolist(), terms=encoder.get_feature_names_out().tolist(),
                idf=encoder.idf_.round(6).tolist(), weights=model.coef_.round(6).tolist(),
                bias=model.intercept_.round(6).tolist())
(root / 'lib/guide/model.json').write_text(json.dumps(artifact, separators=(',', ':'))+'\n')
print(len(texts), 'questions,', features.shape[1], 'features')

# Golden scores catch differences between scikit-learn and the browser runtime.
probes = ['check my status', 'crop science', 'email code', 'save draft', 'ai', 'unfamiliarphrase']
clean = [' '.join(t for t in q.split() if t not in stop) for q in probes]
scores = model.decision_function(encoder.transform(clean))
gold = {q: dict(zip(model.classes_, row.round(7))) for q, row in zip(probes, scores)}
(root / 'ai/parity.json').write_text(json.dumps(gold, indent=2)+'\n')
