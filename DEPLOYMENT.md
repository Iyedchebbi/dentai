# Deployment Guide

This guide covers various deployment options for DentAI Scale.

## Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free)

### Steps

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Add environment variables (if needed):
   - `GEMINI_API_KEY`
7. Click "Deploy"

Your site will be live in minutes with automatic deployments on every push!

## Netlify

### Using Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod
```

### Using Netlify UI

1. Visit [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Deploy!

## GitHub Pages

1. Install gh-pages package:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   {
     "homepage": "https://iyedchebbi.github.io/dentai",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Update `vite.config.ts`:
   ```typescript
   export default defineConfig({
     base: '/dentai/',
     // ... rest of config
   });
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## Custom Server (VPS/Cloud)

### Using Nginx

1. Build the project:
   ```bash
   npm run build
   ```

2. Copy `dist` folder to your server:
   ```bash
   scp -r dist/* user@server:/var/www/dentai/
   ```

3. Configure Nginx:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/dentai;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

4. Restart Nginx:
   ```bash
   sudo systemctl restart nginx
   ```

## Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t dentai-scale .
docker run -p 80:80 dentai-scale
```

## Environment Variables

For production deployments, set these environment variables in your hosting platform:

- `GEMINI_API_KEY`: Your Gemini API key (if using AI features)

Most platforms provide a UI to add environment variables. Never commit `.env.local` to git!

## Post-Deployment Checklist

- [ ] Test all pages and interactions
- [ ] Verify mobile responsiveness
- [ ] Check form submissions
- [ ] Test on multiple browsers
- [ ] Verify analytics are working (if configured)
- [ ] Check console for errors
- [ ] Test loading speed (use Lighthouse)
- [ ] Verify SSL certificate (HTTPS)

## Troubleshooting

### Blank page after deployment
- Check browser console for errors
- Verify build completed successfully
- Check base path in `vite.config.ts`

### 404 errors on refresh
- Configure server to redirect all routes to `index.html`
- Add `_redirects` file for Netlify:
  ```
  /*    /index.html   200
  ```

### Environment variables not working
- Verify they're prefixed correctly in your hosting platform
- Check vite.config.ts for proper variable definitions
- Rebuild and redeploy after adding variables
