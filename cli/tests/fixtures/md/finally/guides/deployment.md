# Guide: Deployment

Deploy your serve-my-md site to any static host.

## Build Output

After `serve-my-md build -d ./docs`:

```
docs/
├── dist/
│   ├── index.html          # Home page
│   ├── getting-started.html
│   ├── guides/
│   │   ├── index.html
│   │   └── installation.html
│   ├── assets/
│   │   ├── index-abc123.css
│   │   └── index-def456.js
│   └── (other routes).html
├── smm.config.json
└── .smmignore
```

Deploy the `dist/` directory.

## Static Hosts

### Netlify

1. Connect repo
2. Build command: `npx serve-my-md build -d ./docs`
3. Publish directory: `docs/dist`
4. Add `baseRoute` in config if using subpath

### Vercel

1. Connect repo
2. Build command: `npx serve-my-md build -d ./docs`
3. Output directory: `docs/dist`
4. Framework: Other

### GitHub Pages

1. Enable Pages in repo settings
2. Source: GitHub Actions
3. Workflow:

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npx serve-my-md build -d ./docs
      - uses: actions/upload-pages-artifact@v3
        with:
          path: docs/dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    steps:
      - uses: actions/deploy-pages@v4
```

### Cloudflare Pages

1. Connect repo
2. Build command: `npx serve-my-md build -d ./docs`
3. Build output: `docs/dist`

### AWS S3 + CloudFront

```bash
# Build
serve-my-md build -d ./docs

# Sync to S3
aws s3 sync docs/dist/ s3://my-bucket --delete

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id XXX --paths "/*"
```

### Docker

```dockerfile
# Build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx serve-my-md build -d ./docs

# Serve stage
FROM nginx:alpine
COPY --from=builder /app/docs/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

### Netlify/Cloudflare/Vercel Edge Functions

For dynamic features (future):
- Search index generation
- RSS feed
- Sitemap

## baseRoute for Subpath Deployment

If deploying to `https://example.com/docs/`:

```json
{
  "baseRoute": "/docs"
}
```

All internal links auto-prepend `/docs`.

## Custom Domain

Add `CNAME` file to `public/` (if using `publicPath`):

```
docs.example.com
```

## Testing Checklist

- [ ] Build produces `dist/` with all routes
- [ ] `index.html` at root
- [ ] All route `.html` files present
- [ ] Assets in `assets/` with hashes
- [ ] Client-side navigation works
- [ ] Direct URL access works (SSG)
- [ ] baseRoute works for subpath
- [ ] 404 handling (if host supports)