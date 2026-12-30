# Private preview on Cloud Run

Build on Linux x86-64 with Node 24, in a clean checkout without credentials or local environment files. Run pnpm install --frozen-lockfile, pnpm build and bash scripts/package-preview.sh ../mazowe-preview.tar.gz. This packages a standalone Next build with static assets. Use only a credential-free build for this demo.

Upload mazowe-preview.tar.gz to Google Cloud Shell in the selected project. Run the following from your home directory.

    tar -xzf mazowe-preview.tar.gz
    cd mazowe-preview
    PROJECT_ID=$(gcloud config get-value project)
    bash scripts/cloud-preview.sh "$PROJECT_ID"

This checks project identity and billing status. Stop if the project is wrong. No changes are made in this mode.

Only after cost approval and checking permissions, run the following inside the extracted directory.

    bash scripts/cloud-preview.sh "$PROJECT_ID" --deploy

The script prompts for confirmation before enabling APIs. It targets Johannesburg (africa-south1), a dedicated runtime service account without project role grants, private access and zero minimum instances. Cloud Build, Artifact Registry, storage and Cloud Run can incur charges even with low traffic. Set budget alerts first. Review inherited IAM permissions. The service has no database or Supabase settings. Intake stays closed. Use Cloud Run's authenticated proxy from Cloud Shell and Web Preview on port 8080 with an authorized invoker account.

    gcloud run services proxy mazowe-college-preview --region=africa-south1 --project="$PROJECT_ID" --port=8080

After testing, remove the preview service and unused build images and source archives in the Cloud console. Inspect storage and billing separately. Keep shared repositories and unrelated services intact.
