# Deploy Digital Commerce Square Free on Vercel (Hobby Plan)

This repository is pre-configured for **Vercel Hobby ($0/month)** with `vercel.json` and serverless API routing (`/api/index.ts`).

## 3 Easy Steps to Go Live

1. **Sync this workspace to your GitHub repository**
   - Click the **GitHub** button in the top toolbar of AI Studio to push the latest files (`vercel.json`, `api/index.ts`, `server/app.ts`, and `src/`).

2. **Import into Vercel (Free)**
   - Go to **https://vercel.com/new**
   - Sign in with **Continue with GitHub**
   - Click **Import** next to your Digital Commerce Square repository
   - Leave all build settings untouched — Vercel automatically reads `vercel.json` (`npm run build` → `dist`).

3. **Add Environment Variable & Deploy**
   - Expand **Environment Variables** (optional, required only for live Gemini AI matching/park guide):
     - **Name:** `GEMINI_API_KEY`
     - **Value:** your Gemini API key
   - Click **Deploy**. Your app will be live on a `*.vercel.app` URL in ~1 minute.

> Every future push to GitHub will automatically trigger a new free deployment on Vercel.
