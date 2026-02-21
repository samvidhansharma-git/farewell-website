# Deployment Guide - For My Akka 🤍

This guide will help you deploy your farewell website to Vercel for permanent hosting.

## Prerequisites

- GitHub account (free at [github.com](https://github.com))
- Vercel account (free at [vercel.com](https://vercel.com))

## Step 1: Create a GitHub Repository

### Option A: Using GitHub Web Interface (Easiest)

1. Go to [github.com/new](https://github.com/new)
2. **Repository name:** `farewell-website`
3. **Description:** "A production-grade cinematic emotional farewell website"
4. **Visibility:** Choose "Public" or "Private" (your preference)
5. **Do NOT initialize** with README, .gitignore, or license (we already have these)
6. Click **"Create repository"**

### Option B: Using GitHub CLI

If you have GitHub CLI installed:

```bash
gh repo create farewell-website --source=. --remote=origin --push
```

## Step 2: Push Your Code to GitHub

After creating the repository, you'll see instructions. Follow these commands:

```bash
cd /home/ubuntu/farewell-website

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/farewell-website.git

# Rename branch to main (optional but recommended)
git branch -M main

# Push your code
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username.**

### Verify Push Was Successful

Visit `https://github.com/YOUR_USERNAME/farewell-website` and you should see your code.

## Step 3: Deploy to Vercel

### Option A: Using Vercel Web Interface (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Continue with GitHub"** and authorize Vercel
3. Search for and select `farewell-website` repository
4. Click **"Import"**
5. Vercel will auto-detect Next.js configuration
6. Click **"Deploy"**

Your site will be deployed in 1-2 minutes! ✨

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project directory
cd /home/ubuntu/farewell-website
vercel

# Follow the prompts and select your GitHub account
```

## Step 4: Get Your Live URL

After deployment completes, Vercel will show you:
- **Production URL:** `https://farewell-website.vercel.app` (or similar)
- **Preview URL:** For testing before production

Your website is now live! 🎉

## Step 5: Custom Domain (Optional)

To use your own domain:

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your `farewell-website` project
3. Go to **Settings → Domains**
4. Enter your domain name
5. Follow DNS configuration instructions from your domain provider

Popular domain providers:
- [Namecheap](https://www.namecheap.com)
- [GoDaddy](https://www.godaddy.com)
- [Google Domains](https://domains.google)
- [Cloudflare](https://www.cloudflare.com)

## Step 6: Automatic Deployments

Once connected to GitHub:
- **Every push to `main` branch** = automatic deployment
- **Pull requests** = preview deployments
- **Rollback** = easy version management in Vercel dashboard

## Updating Your Website

To make changes:

```bash
# Make your edits locally
# Edit files in src/components/ or src/app/

# Test locally
npm run dev

# Commit and push
git add .
git commit -m "Your change description"
git push origin main

# Vercel automatically deploys!
```

## Troubleshooting

### Build Fails on Vercel

If deployment fails:

1. Check **Vercel Dashboard → Deployments → Failed deployment**
2. Click on the failed deployment to see error logs
3. Common issues:
   - Missing environment variables
   - TypeScript errors
   - Dependency issues

### Site Shows Old Content

- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)
- Check Vercel deployment status

### Custom Domain Not Working

- Wait 24-48 hours for DNS propagation
- Verify DNS records in your domain provider
- Check Vercel domain settings

## Environment Variables (If Needed)

If you add environment variables later:

1. Go to **Vercel Dashboard → Settings → Environment Variables**
2. Add variable name and value
3. Select which environments (Production, Preview, Development)
4. Save and redeploy

## Monitoring & Analytics

Vercel provides:
- **Web Analytics:** Real-time visitor data
- **Performance Insights:** Load times, Core Web Vitals
- **Error Tracking:** Automatic error reporting

Access in Vercel Dashboard → Analytics

## Backup & Version Control

Your GitHub repository is your backup:
- All code changes are tracked
- Easy to rollback to previous versions
- Can clone to any machine anytime

```bash
# Clone your repository anytime
git clone https://github.com/YOUR_USERNAME/farewell-website.git
```

## Support

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **GitHub Help:** [docs.github.com](https://docs.github.com)

---

## Quick Reference

| Step | Command |
|------|---------|
| Initialize Git | `git init` |
| Add remote | `git remote add origin <url>` |
| Push to GitHub | `git push -u origin main` |
| Deploy to Vercel | Visit vercel.com/new and import repo |
| Update website | Edit → `git add .` → `git commit` → `git push` |

---

**Your website will be live and permanent once deployed to Vercel!** 🌍✨

Made with 🤍 and respect.
