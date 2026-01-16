# Dune Imperium Leader Randomizer - Deployment Guide

## Quick Deploy to Vercel

### Method 1: One-Click Deploy (Easiest)
1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign in and click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect settings - just click "Deploy"!

### Method 2: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Method 3: GitHub Integration
1. Push to GitHub
2. Connect your GitHub repo to Vercel
3. Automatic deployments on every push to main branch

## Important Notes

- **Node.js Version**: Vercel automatically uses Node.js 20+, which is required for this project
- **Build Command**: `npm run build` (already configured)
- **Output Directory**: `dist` (already configured)
- **Framework**: Vite (auto-detected)

## Environment Setup

No environment variables are required for this project!

## Post-Deployment

After deployment, you'll receive:
- Production URL (e.g., `your-project.vercel.app`)
- Preview URLs for each git push
- Automatic HTTPS
- Global CDN distribution

## Customization

To customize the leader list, edit `src/App.jsx` and update the `allLeaders` array.

## Troubleshooting

If deployment fails:
1. Ensure your `package.json` has all dependencies
2. Check that `vercel.json` is present
3. Verify Node.js version in Vercel settings (should be 20.x)

## Local Development

**Note**: This project requires Node.js 20+ for local development.

If you have an older Node.js version:
1. Install [nvm](https://github.com/nvm-sh/nvm)
2. Run `nvm use` (will use version from `.nvmrc`)
3. Run `npm install`
4. Run `npm run dev`

---

Happy deploying! 🚀

