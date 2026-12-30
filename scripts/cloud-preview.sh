#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
project="${1:?Pass the Google Cloud project ID}"
region="${REGION:-africa-south1}"
service=mazowe-college-preview
gcloud projects describe "$project" --format='table(projectId,name,lifecycleState)'
gcloud billing projects describe "$project" --format='table(billingEnabled)'
echo "Target: $service in $region"
if [[ "${2:-}" != "--deploy" ]]; then
  echo "Read-only check complete. No services changed."
  exit 0
fi
echo "Cloud Build, Artifact Registry and Cloud Run can incur charges."
read -r -p "Enter the project ID again to deploy a private preview: " confirmation
[[ "$confirmation" == "$project" ]] || exit 1
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com iam.googleapis.com --project="$project"
existing=$(gcloud run services list --project="$project" --region="$region" --format="value(metadata.name)")
if grep -Fxq "$service" <<< "$existing"; then echo "Service already exists. Stopping to protect its configuration."; exit 1; fi
account=mazowe-preview
identity="$account@$project.iam.gserviceaccount.com"
if ! gcloud iam service-accounts describe "$identity" --project="$project" >/dev/null 2>&1; then
  gcloud iam service-accounts create "$account" --project="$project" --display-name="Mazowe preview runtime"
fi
gcloud run deploy "$service" --project="$project" --region="$region" --source=. \
  --service-account="$identity" --no-allow-unauthenticated --port=8080 \
  --min-instances=0 --max-instances=1 --memory=512Mi --cpu=1 \
  --clear-env-vars --clear-secrets
