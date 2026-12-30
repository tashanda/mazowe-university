# GitHub Actions and private Cloud Run delivery

Feature branches open pull requests for review. Use develop for integration and main for releases. The workflow checks both branches. Only main may update the existing private preview. Production admissions are outside this pipeline.

## Verification

The Admissions regression job installs locked dependencies and runs lint, type checks, migrations and Playwright against a disposable PostgreSQL service and a loopback identity fixture. It cannot verify real email delivery. The Preview container job builds separately without credentials and checks the homepage, closed intake and an image over HTTP. The deployment job loads that exact tested image.

## One-time setup

1. Review the workflow and scripts. Protect main against direct pushes and require Admissions regression and Preview container. Configure the GitHub preview environment to allow main only. Add a reviewer if independent approval is available.
2. In Google Cloud Shell use an authorized project administrator. Download the reviewed scripts/connect-github.sh from this repository and run the following commands from the directory containing the script.

       bash connect-github.sh
       bash connect-github.sh --apply

   The first verifies the project and existing runtime identity. The second prompts before enabling APIs and granting permissions. Reserve the mazowe-github pool, mazowe-delivery account and mazowe-preview registry exclusively for this workflow. An existing college provider in that pool will be updated. Verify existing resources before proceeding. Image storage and Cloud Run can incur charges. Monitor billing and remove obsolete images while preserving rollback revisions.
3. In GitHub Settings → Secrets and variables → Actions → Variables create the repository variable ENABLE_CLOUD_PREVIEW with value true. No service account key is needed. The provider matches the repository and owner IDs, main ref, workflow path, event and preview environment.
4. After merging into main, run College delivery from Actions if the merge happened before setup. Verify the successful run, the Cloud Run revision and private access using the authenticated proxy in CLOUD_RUN.md. Verify anonymous requests are denied. Deployment only updates the preview image and preserves the existing access policy.

To pause deployments set the variable to false and cancel pending runs. To roll back, route traffic to a previously verified revision in Cloud Run, then revert the offending code by pull request. To revoke cloud access disable the dedicated identity provider. The deployment account has writer access on one registry, developer access on one service and permission to act as its runtime identity. Keep the runtime identity unprivileged.
