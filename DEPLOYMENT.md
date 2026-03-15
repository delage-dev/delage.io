# Deploying delage.io on Google Cloud (Cloud Run)

Cloud Run is the lowest-cost GCP option for a Next.js site with an API route. It scales to zero when idle (you only pay for actual requests), includes a generous free tier (2 million requests/month), and requires no infrastructure management.

## Prerequisites

- A Google Cloud account with billing enabled
- [gcloud CLI](https://cloud.google.com/sdk/docs/install) installed and authenticated
- [Docker](https://docs.docker.com/get-docker/) installed locally
- A [Resend](https://resend.com) account with a verified `delage.io` domain and an API key

## 1. Create a GCP Project

```bash
gcloud projects create delage-io --name="delage.io"
gcloud config set project delage-io

# Enable required APIs
gcloud services enable run.googleapis.com artifactregistry.googleapis.com cloudbuild.googleapis.com
```

## 2. Add the Dockerfile

Create `src/Dockerfile`:

```dockerfile
FROM node:22-alpine AS base

# --- Dependencies ---
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# --- Build ---
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# --- Production ---
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 8080

CMD ["node", "server.js"]
```

Create `src/.dockerignore`:

```
node_modules
.next
.git
```

## 3. Configure Next.js for Standalone Output

Update `src/next.config.ts` to produce a self-contained build:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
};

export default nextConfig;
```

## 4. Set the RESEND_API_KEY Environment Variable

Cloud Run environment variables are set during service deployment (step 6). The value comes from your Resend dashboard:

1. Log in to [resend.com/api-keys](https://resend.com/api-keys)
2. Create a new API key (or copy an existing one)
3. Save it — you'll pass it as `RESEND_API_KEY` in the deploy command below

> **Do not** commit the key to the repo. It is injected at runtime via Cloud Run's `--set-env-vars` flag.

For local development, create a `src/.env.local` file (already gitignored by Next.js):

```
RESEND_API_KEY=re_your_key_here
```

## 5. Build and Push the Container Image

```bash
# Create an Artifact Registry repository (one-time)
gcloud artifacts repositories create delage-io \
  --repository-format=docker \
  --location=us-central1

# Build and push
cd src
gcloud builds submit \
  --tag us-central1-docker.pkg.dev/delage-io/delage-io/web:latest
```

## 6. Deploy to Cloud Run

```bash
gcloud run deploy delage-io \
  --image us-central1-docker.pkg.dev/delage-io/delage-io/web:latest \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080 \
  --memory 256Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 3 \
  --set-env-vars "RESEND_API_KEY=re_your_key_here"
```

Replace `re_your_key_here` with your actual Resend API key.

Cloud Run will return a URL like `https://delage-io-xxxxx-uc.a.run.app`.

## 7. Connect Your Custom Domain

```bash
gcloud run domain-mappings create \
  --service delage-io \
  --domain delage.io \
  --region us-central1
```

This will output DNS records (A and/or AAAA). Add them to your domain registrar's DNS settings. GCP provisions a managed TLS certificate automatically once DNS propagates.

## 8. Redeploy on Changes

After making changes, rebuild and redeploy:

```bash
cd src
gcloud builds submit \
  --tag us-central1-docker.pkg.dev/delage-io/delage-io/web:latest

gcloud run deploy delage-io \
  --image us-central1-docker.pkg.dev/delage-io/delage-io/web:latest \
  --region us-central1
```

## Cost Estimate

| Resource | Free Tier | Beyond Free Tier |
|---|---|---|
| Cloud Run | 2M requests/month, 360k vCPU-seconds, 180k GiB-seconds | ~$0.00002400/vCPU-second |
| Artifact Registry | 500 MB storage | $0.10/GB/month |
| Cloud Build | 120 build-minutes/day | $0.003/build-minute |

For a personal portfolio with low traffic, **this should stay within the free tier entirely** — meaning $0/month.
