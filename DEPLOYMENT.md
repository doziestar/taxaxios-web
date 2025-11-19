# Deployment Guide

This application supports **both monolithic and separate deployments** for each role-based portal.

## Deployment Options

### Option 1: Monolithic Deployment (All Roles)

Deploy a single application that handles all roles:

```bash
pnpm build
```

This creates a single `dist/` folder with all roles accessible via routing.

**Use Case**: Single domain, shared infrastructure, simpler deployment.

### Option 2: Separate Deployments (Recommended for Scale)

Deploy each role and the landing page as separate applications:

```bash
# Build all separately
pnpm build:all

# Or build individually
pnpm build:landing  # Creates dist-landing/ (public landing page)
pnpm build:admin    # Creates dist-admin/
pnpm build:bank     # Creates dist-bank/
pnpm build:company  # Creates dist-company/
pnpm build:user     # Creates dist-user/
```

**Use Case**:

- Different domains/subdomains per role
- Independent scaling
- Separate CDN deployments
- Different security requirements
- Team autonomy

## Separate Deployment Structure

Each role and the landing page gets its own:

- **Entry point**: `main-{role}.tsx` or `main-landing.tsx`
- **HTML file**: `index-{role}.html` or `index-landing.html`
- **Build config**: `vite.config.{role}.ts` or `vite.config.landing.ts`
- **Output directory**: `dist-{role}/` or `dist-landing/`

### Build Outputs

```
app/
├── dist-landing/    # Landing page build (public)
├── dist-admin/      # Admin portal build
├── dist-bank/       # Bank portal build
├── dist-company/    # Company portal build
└── dist-user/       # User portal build
```

## Development

### Monolithic Development

```bash
pnpm dev
```

Access at `http://localhost:3000` with all routes available.

### Separate Role Development

```bash
# Landing page (public)
pnpm dev:landing    # Runs on port 3001

# Admin portal
pnpm dev:admin      # Runs on port 3000

# Bank portal
pnpm dev:bank       # Runs on port 3000 (stop admin first)

# Company portal
pnpm dev:company    # Runs on port 3000

# User portal
pnpm dev:user       # Runs on port 3000
```

**Note**:

- Landing page runs on port **3001** (separate from other portals)
- Other portals use port 3000. Run one at a time, or configure different ports in each vite config.

## Deployment Examples

### Example 1: Separate Subdomains

```
taxaxios.com         → dist-landing/ (public landing page)
admin.taxaxios.com   → dist-admin/
bank.taxaxios.com    → dist-bank/
company.taxaxios.com → dist-company/
app.taxaxios.com     → dist-user/
```

### Example 2: Path-based Routing (Nginx)

```nginx
server {
    listen 80;
    server_name taxaxios.com;

    # Landing page (public)
    location = / {
        alias /var/www/dist-landing;
        try_files /index.html =404;
    }

    location /admin {
        alias /var/www/dist-admin;
        try_files $uri $uri/ /index.html;
    }

    location /bank {
        alias /var/www/dist-bank;
        try_files $uri $uri/ /index.html;
    }

    location /company {
        alias /var/www/dist-company;
        try_files $uri $uri/ /index.html;
    }

    location /user {
        alias /var/www/dist-user;
        try_files $uri $uri/ /index.html;
    }
}
```

### Example 3: Cloud Deployment (Vercel/Netlify)

Create separate projects:

1. **Landing Page Project** (Public)

   - Build command: `pnpm build:landing`
   - Output directory: `dist-landing`

2. **Admin Project**

   - Build command: `pnpm build:admin`
   - Output directory: `dist-admin`

3. **Bank Project**

   - Build command: `pnpm build:bank`
   - Output directory: `dist-bank`

4. **Company Project**

   - Build command: `pnpm build:company`
   - Output directory: `dist-company`

5. **User Project**
   - Build command: `pnpm build:user`
   - Output directory: `dist-user`

### Example 4: Docker Deployment

```dockerfile
# Multi-stage build for all roles
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build:all

# Admin service
FROM nginx:alpine
COPY --from=builder /app/dist-admin /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Or separate Dockerfiles for each role.

## Shared Code Benefits

Even with separate deployments, all apps share:

- ✅ **Domain models** (`src/domain/`)
- ✅ **Infrastructure** (`src/infrastructure/`)
- ✅ **Application services** (`src/application/`)
- ✅ **UI components** (`src/presentation/components/`)
- ✅ **Shared utilities** (`src/shared/`)

This means:

- Single source of truth for business logic
- Consistent UI components
- Shared API client and auth
- Easy maintenance and updates

## Environment Variables

Each deployment can have different environment variables:

### Admin Portal

```env
VITE_API_BASE_URL=https://api.taxaxios.com/admin
VITE_APP_NAME=TaxAxios Admin
```

### Bank Portal

```env
VITE_API_BASE_URL=https://api.taxaxios.com/bank
VITE_APP_NAME=TaxAxios Bank
```

## CI/CD Pipeline Example

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-admin:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: pnpm build:admin
      - run: # Deploy dist-admin/

  deploy-bank:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: pnpm build:bank
      - run: # Deploy dist-bank/


  # Similar for company and user
```

## Benefits of Separate Deployments

1. **Independent Scaling**: Scale each portal based on usage
2. **Faster Deployments**: Deploy only what changed
3. **Better Security**: Isolate sensitive portals (admin)
4. **Team Autonomy**: Different teams can own different portals
5. **CDN Optimization**: Different caching strategies per portal
6. **Cost Optimization**: Pay only for what you use

## Migration Path

You can start with monolithic and migrate to separate deployments:

1. **Phase 1**: Monolithic deployment
2. **Phase 2**: Build separate bundles, deploy together
3. **Phase 3**: Deploy to separate domains/CDNs
4. **Phase 4**: Independent CI/CD pipelines

## Troubleshooting

### Build fails for specific role

- Check that the corresponding `main-{role}.tsx` exists
- Verify `index-{role}.html` exists
- Ensure vite config file exists

### Routes not working in separate deployment

- Ensure your server/hosting is configured for SPA routing
- Check that all routes redirect to `index.html`

### Shared code not updating

- Rebuild all apps: `pnpm build:all`
- Clear build cache if needed

## Best Practices

1. ✅ Use environment variables for API endpoints
2. ✅ Configure proper CORS for each deployment
3. ✅ Set up separate monitoring for each portal
4. ✅ Use feature flags for gradual rollouts
5. ✅ Keep shared code in sync across deployments
6. ✅ Version your deployments consistently
