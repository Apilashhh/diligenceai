# DiligenceAI — Deployment Guide

## Deploy in 10 minutes, free, forever

### What you need
- GitHub account (free) → https://github.com
- Vercel account (free) → https://vercel.com
- Anthropic API key → https://console.anthropic.com (add $5 credits, lasts months)

---

## Step 1 — Put files on GitHub

1. Go to https://github.com/new
2. Name your repo: `diligenceai`
3. Click "Create repository"
4. Upload all these files keeping the same folder structure:
   ```
   diligenceai/
   ├── api/
   │   ├── analyse.js
   │   └── ask.js
   ├── public/
   │   └── index.html
   ├── package.json
   └── vercel.json
   ```

---

## Step 2 — Deploy on Vercel

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your `diligenceai` repo
4. Click "Deploy" — Vercel auto-detects everything
5. Wait ~60 seconds → your site is live at `diligenceai.vercel.app`

---

## Step 3 — Add your API key (CRITICAL)

Without this, analysis won't work.

1. In Vercel dashboard → your project → "Settings" tab
2. Click "Environment Variables"
3. Add:
   - **Name**: `ANTHROPIC_API_KEY`
   - **Value**: your key from https://console.anthropic.com/keys
4. Click "Save"
5. Go to "Deployments" tab → click the 3 dots → "Redeploy"

Your site is now 100% live. Free. Forever.

---

## Cost estimate
- Vercel: FREE (Hobby plan, unlimited)
- Anthropic API: ~$0.003 per analysis (3 cents for 10 analyses)
- Domain yourname.vercel.app: FREE

## Custom domain later (optional, ~€12/year)
1. Buy domain on OVH or Namecheap
2. In Vercel: Settings → Domains → Add domain
3. Follow DNS instructions (5 minutes)

---

## Monetisation when ready
Add Stripe (free to set up):
- Go to https://stripe.com
- Create a payment link for €49/month subscription
- Add the link to your header as "Upgrade to Pro"
