# Deployment Guide

## Vercel (Recommended)

### Option 1: Via Vercel Dashboard
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel auto-detects Next.js - click "Deploy"
6. Your site will be live at `https://your-project.vercel.app`

### Option 2: Via Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

---

## Google Cloud Platform (GCP)

### Option A: Cloud Run (Serverless)

1. **Install Google Cloud CLI**
   ```bash
   # macOS
   brew install google-cloud-sdk
   
   # Or download from https://cloud.google.com/sdk/docs/install
   ```

2. **Authenticate and set project**
   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```

3. **Create a Dockerfile**
   ```dockerfile
   FROM node:18-alpine AS builder
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build

   FROM node:18-alpine AS runner
   WORKDIR /app
   ENV NODE_ENV=production
   COPY --from=builder /app/.next/standalone ./
   COPY --from=builder /app/.next/static ./.next/static
   COPY --from=builder /app/public ./public
   EXPOSE 3000
   CMD ["node", "server.js"]
   ```

4. **Update next.config.js for standalone output**
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'standalone',
   }
   module.exports = nextConfig
   ```

5. **Deploy to Cloud Run**
   ```bash
   # Build and deploy in one command
   gcloud run deploy vybd \
     --source . \
     --region us-central1 \
     --allow-unauthenticated
   ```

### Option B: Firebase Hosting (Static Export)

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login and initialize**
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Configure firebase.json**
   ```json
   {
     "hosting": {
       "public": "out",
       "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
       "rewrites": [
         {
           "source": "**",
           "destination": "/index.html"
         }
       ]
     }
   }
   ```

4. **Build and deploy**
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

### Option C: Cloud Storage + Cloud CDN (Static Export)

1. **Build the static site**
   ```bash
   npm run build
   ```

2. **Create a Cloud Storage bucket**
   ```bash
   gsutil mb -l us-central1 gs://vybd-website
   ```

3. **Upload the static files**
   ```bash
   gsutil -m cp -r out/* gs://vybd-website
   ```

4. **Make bucket public**
   ```bash
   gsutil iam ch allUsers:objectViewer gs://vybd-website
   ```

5. **Configure as static website**
   ```bash
   gsutil web set -m index.html -e 404.html gs://vybd-website
   ```

6. **Access at**: `https://storage.googleapis.com/vybd-website/index.html`

   For custom domain + CDN, set up a Cloud Load Balancer with Cloud CDN.

---

## Environment Variables

If you add environment variables later:

**Vercel**: Add in Project Settings → Environment Variables

**GCP Cloud Run**: 
```bash
gcloud run deploy vybd --set-env-vars "KEY=value"
```

**Firebase**: Use `.env` files or Firebase config
