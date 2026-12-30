#!/usr/bin/env bash
# Run from an authorized Cloud Shell. The default mode makes no changes.
set -euo pipefail
project=mazowe-college-platform
number=914265764074
region=africa-south1
service=mazowe-college-preview
pool=mazowe-github
account=mazowe-delivery
repo=mazowe-preview
email="$account@$project.iam.gserviceaccount.com"
runtime="mazowe-preview@$project.iam.gserviceaccount.com"
g(){ gcloud "$@" --project="$project"; }
[[ "$(g projects describe "$project" --format='value(projectNumber)')" == "$number" ]]
actual=$(g run services describe "$service" --region="$region" --format='value(spec.template.spec.serviceAccountName)')
[[ "$actual" == "$runtime" ]] || { echo 'Unexpected Cloud Run runtime identity. Check the preview service.'; exit 1; }
echo "Verified target: $project / $region / $service"
if [[ "${1:-}" != --apply ]]; then
  echo 'Read-only checks complete. No changes made.'
  exit 0
fi
echo 'This authorizes the main branch delivery workflow to update the preview and store images. Charges may apply.'
read -r -p 'Confirm the Google Cloud project ID: ' ok
[[ "$ok" == "$project" ]] || exit 1
g services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com artifactregistry.googleapis.com
if ! g artifacts repositories describe "$repo" --location="$region" >/dev/null 2>&1; then
  g artifacts repositories create "$repo" --location="$region" --repository-format=docker
fi
if ! g iam service-accounts describe "$email" >/dev/null 2>&1; then
  g iam service-accounts create "$account" --display-name='Mazowe preview delivery'
fi
if ! g iam workload-identity-pools describe "$pool" --location=global >/dev/null 2>&1; then
  g iam workload-identity-pools create "$pool" --location=global
fi
providers=$(g iam workload-identity-pools providers list --location=global --workload-identity-pool="$pool" --format='value(name)')
provider="projects/$number/locations/global/workloadIdentityPools/$pool/providers/college"
[[ -z "$providers" || "$providers" == "$provider" ]] || { echo 'Expected a dedicated identity pool.'; exit 1; }
command=create-oidc
if [[ -n "$providers" ]]; then command=update-oidc; fi
condition="assertion.repository_id=='1311293952' && assertion.repository_owner_id=='164828828' && assertion.ref=='refs/heads/main' && assertion.workflow_ref=='tashanda/mazowe-university/.github/workflows/college.yml@refs/heads/main' && assertion.environment=='preview' && assertion.event_name in ['push','workflow_dispatch']"
g iam workload-identity-pools providers "$command" college --location=global --workload-identity-pool="$pool" \
  --issuer-uri=https://token.actions.githubusercontent.com \
  --attribute-mapping='google.subject=assertion.sub,attribute.repository_id=assertion.repository_id' \
  --attribute-condition="$condition"
g iam service-accounts add-iam-policy-binding "$email" --role=roles/iam.workloadIdentityUser \
  --member="principalSet://iam.googleapis.com/projects/$number/locations/global/workloadIdentityPools/$pool/attribute.repository_id/1311293952"
member="serviceAccount:$email"
g iam service-accounts add-iam-policy-binding "$runtime" --role=roles/iam.serviceAccountUser --member="$member"
g artifacts repositories add-iam-policy-binding "$repo" --location="$region" --role=roles/artifactregistry.writer --member="$member"
g run services add-iam-policy-binding "$service" --region="$region" --role=roles/run.developer --member="$member"
echo 'Federation configured. Review the GitHub preview environment before enabling delivery.'
