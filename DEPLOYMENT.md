# Heroku Deployment Guide

## Quick Start

Follow these steps to deploy your ATPL Auction app to Heroku:

### 1. Prerequisites

- [ ] Heroku account (sign up at https://www.heroku.com)
- [ ] Heroku CLI installed (download from https://devcenter.heroku.com/articles/heroku-cli)
- [ ] Git installed and configured

### 2. Install Heroku CLI

Download and install from: https://devcenter.heroku.com/articles/heroku-cli

### 3. Login to Heroku

```bash
heroku login
```

This will open a browser window for authentication.

### 4. Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Initial commit"
```

### 5. Create Heroku App

```bash
heroku create your-app-name
```

Replace `your-app-name` with your desired app name. If you don't specify a name, Heroku will generate a random one.

**Note:** App names must be unique across all Heroku apps.

### 6. Deploy to Heroku

```bash
git push heroku main
```

If your default branch is `master`, use:
```bash
git push heroku master
```

### 7. Open Your App

```bash
heroku open
```

This will open your deployed app in the browser.

## Useful Heroku Commands

### View Logs
```bash
heroku logs --tail
```

### View App Info
```bash
heroku info
```

### Restart App
```bash
heroku restart
```

### Open App in Browser
```bash
heroku open
```

### View App URL
```bash
heroku apps:info
```

### Scale Dynos (if needed)
```bash
heroku ps:scale web=1
```

## Troubleshooting

### Build Fails

1. Check the build logs:
   ```bash
   heroku logs --tail
   ```

2. Common issues:
   - Missing dependencies: Make sure all dependencies are in `package.json`
   - Node version: Heroku will use the version specified in `engines.node`
   - Build errors: Check that `npm run build` works locally

### App Crashes

1. Check runtime logs:
   ```bash
   heroku logs --tail
   ```

2. Common issues:
   - Port binding: The app must listen on `process.env.PORT`
   - Missing environment variables: Set them using `heroku config:set KEY=value`

### App Not Loading

1. Verify the build completed:
   ```bash
   heroku logs --tail
   ```

2. Check that `dist` folder exists and contains built files

3. Verify the server is running:
   ```bash
   heroku ps
   ```

## Updating Your App

After making changes:

1. Commit your changes:
   ```bash
   git add .
   git commit -m "Your commit message"
   ```

2. Push to Heroku:
   ```bash
   git push heroku main
   ```

## Environment Variables

If you need to set environment variables:

```bash
heroku config:set VARIABLE_NAME=value
```

View all environment variables:
```bash
heroku config
```

## File Structure for Deployment

The following files are required for Heroku deployment:

- `package.json` - Contains dependencies and scripts
- `Procfile` - Tells Heroku how to run your app
- `server.js` - Express server to serve the built React app
- `vite.config.js` - Vite configuration
- `dist/` - Built files (created during deployment)

## Notes

- Heroku automatically runs `npm install` and `npm run build` during deployment
- The app uses Express to serve static files from the `dist` directory
- All routes are handled by serving `index.html` (for React Router compatibility)
- The app listens on the port provided by Heroku (`process.env.PORT`)

