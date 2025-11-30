# Vercel Deployment Guide

## Quick Start

Follow these steps to deploy your ATPL Auction app to Vercel:

### 1. Prerequisites

- [ ] Vercel account (sign up at https://vercel.com - free account available)
- [ ] Git repository (GitHub, GitLab, or Bitbucket) - **Recommended**
- OR Vercel CLI installed (for command-line deployment)

## Method 1: Deploy via Vercel Dashboard (Recommended - Easiest)

### Step 1: Push to Git Repository

1. **Create a Git repository** (if you haven't already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub/GitLab/Bitbucket:**
   - Create a new repository on GitHub/GitLab/Bitbucket
   - Push your code:
     ```bash
     git remote add origin <your-repo-url>
     git push -u origin main
     ```
     (Use `master` if that's your default branch)

### Step 2: Deploy on Vercel

1. **Go to Vercel**: https://vercel.com
2. **Sign up/Login** with your GitHub/GitLab/Bitbucket account
3. **Click "Add New Project"**
4. **Import your repository** from the list
5. **Configure the project:**
   - Framework Preset: **Vite** (should auto-detect)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `dist` (auto-filled)
   - Install Command: `npm install` (auto-filled)
6. **Click "Deploy"**

That's it! Your app will be deployed in seconds.

## Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

From your project directory:

```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No** (for first deployment)
- Project name? (Press Enter for default or enter custom name)
- Directory? (Press Enter for `./`)
- Override settings? **No** (Vercel auto-detects Vite)

### Step 4: Deploy to Production

```bash
vercel --prod
```

## Accessing Your App

After deployment, Vercel will provide you with:
- **Production URL**: `https://your-app-name.vercel.app`
- **Preview URLs**: For each deployment/commit

## Updating Your App

### Via Git (Automatic Deployments)

1. **Make changes** to your code
2. **Commit and push:**
   ```bash
   git add .
   git commit -m "Your changes"
   git push
   ```
3. **Vercel automatically deploys** - No manual steps needed!

### Via CLI

```bash
vercel --prod
```

## Vercel Configuration

The `vercel.json` file contains the deployment configuration:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This ensures:
- ✅ Correct build command
- ✅ Correct output directory
- ✅ All routes serve `index.html` (for React Router compatibility)

## Useful Vercel Commands

### View Deployments
```bash
vercel ls
```

### View Project Info
```bash
vercel inspect
```

### View Logs
```bash
vercel logs
```

### Open Project Dashboard
```bash
vercel
```
Then select "Open Dashboard"

## Environment Variables

### Via Dashboard:
1. Go to your project on Vercel
2. Click **Settings** → **Environment Variables**
3. Add your variables
4. Redeploy

### Via CLI:
```bash
vercel env add VARIABLE_NAME
```

## Custom Domain

1. Go to your project on Vercel Dashboard
2. Click **Settings** → **Domains**
3. Add your domain
4. Follow DNS configuration instructions

## Advantages of Vercel

- ✅ **Automatic deployments** from Git
- ✅ **Preview deployments** for every commit/PR
- ✅ **Fast global CDN**
- ✅ **Zero configuration** for Vite/React
- ✅ **Free tier** with generous limits
- ✅ **Instant rollbacks**
- ✅ **Analytics** (on paid plans)

## Troubleshooting

### Build Fails

1. **Check build logs** in Vercel Dashboard
2. **Test build locally:**
   ```bash
   npm run build
   ```
3. **Common issues:**
   - Missing dependencies: Ensure all are in `package.json`
   - Build errors: Fix any TypeScript/ESLint errors
   - Node version: Vercel uses Node 18+ by default

### App Not Loading

1. **Check deployment logs** in Vercel Dashboard
2. **Verify build output:**
   - Ensure `dist` folder is created
   - Check that `index.html` exists in `dist`
3. **Check browser console** for errors

### Routes Not Working

- The `vercel.json` includes rewrites to handle all routes
- If issues persist, ensure the rewrite rule is correct

## File Structure

Files needed for Vercel deployment:

- ✅ `package.json` - Dependencies and scripts
- ✅ `vercel.json` - Vercel configuration (optional but recommended)
- ✅ `vite.config.js` - Vite configuration
- ✅ `dist/` - Built files (created during deployment)

**Not needed:**
- ❌ `server.js` - Vercel handles serving automatically
- ❌ `Procfile` - Not used by Vercel

## Next Steps

1. **Set up automatic deployments** by connecting your Git repository
2. **Add custom domain** (optional)
3. **Configure environment variables** (if needed)
4. **Enable analytics** (optional, paid feature)

## Support

- Vercel Documentation: https://vercel.com/docs
- Vercel Community: https://github.com/vercel/vercel/discussions
