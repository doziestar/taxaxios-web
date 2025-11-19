# Separate Deployments Setup

## Overview

The application now supports **separate deployments** for each role while maintaining **shared, reusable code**. This allows you to:

- Deploy admin, bank, company, and user portals independently
- Scale each portal separately
- Use different domains/subdomains for each role
- Maintain a single codebase with shared components and logic

## Quick Start

### Build All Separately

```bash
# Build all role-specific apps
pnpm build:all

# Or build individually
pnpm build:admin
pnpm build:bank
pnpm build:company
pnpm build:user
```

### Development

```bash
# Develop a specific role
pnpm dev:admin
pnpm dev:bank
pnpm dev:company
pnpm dev:user
```

## File Structure

```
app/
├── src/
│   ├── main.tsx              # Monolithic entry (original)
│   ├── main-admin.tsx        # Admin portal entry
│   ├── main-bank.tsx         # Bank portal entry
│   ├── main-company.tsx      # Company portal entry
│   ├── main-user.tsx         # User portal entry
│   └── ...                   # Shared code (all layers)
├── index.html                # Monolithic HTML
├── index-admin.html          # Admin HTML
├── index-bank.html           # Bank HTML
├── index-company.html        # Company HTML
├── index-user.html           # User HTML
├── vite.config.ts            # Monolithic config
├── vite.config.admin.ts     # Admin build config
├── vite.config.bank.ts      # Bank build config
├── vite.config.company.ts    # Company build config
└── vite.config.user.ts      # User build config
```

## Build Outputs

After building, you'll have separate output directories:

```
app/
├── dist/          # Monolithic build (if using pnpm build)
├── dist-admin/    # Admin portal build
├── dist-bank/     # Bank portal build
├── dist-company/  # Company portal build
└── dist-user/     # User portal build
```

## What's Shared

Even with separate deployments, all apps share:

✅ **Domain Models** - Business entities and types  
✅ **Infrastructure** - API client, auth, logging  
✅ **Application Layer** - Services, hooks, stores  
✅ **UI Components** - All reusable components  
✅ **Shared Utilities** - Formatting, validation, etc.

This means:
- Single source of truth for business logic
- Consistent UI/UX across all portals
- Shared authentication and API handling
- Easy maintenance and updates

## Deployment Examples

### Example 1: Separate Subdomains

```
admin.taxaxios.com   → Serve dist-admin/
bank.taxaxios.com    → Serve dist-bank/
company.taxaxios.com → Serve dist-company/
app.taxaxios.com     → Serve dist-user/
```

### Example 2: Vercel/Netlify

Create 4 separate projects, each pointing to:
- Build command: `pnpm build:{role}`
- Output directory: `dist-{role}`

### Example 3: Docker

```dockerfile
# Build all
RUN pnpm build:all

# Serve admin
COPY dist-admin /usr/share/nginx/html
```

## Benefits

1. **Independent Scaling** - Scale each portal based on usage
2. **Faster Deployments** - Deploy only what changed
3. **Better Security** - Isolate sensitive portals
4. **Team Autonomy** - Different teams can own different portals
5. **CDN Optimization** - Different caching strategies
6. **Cost Optimization** - Pay only for what you use

## Migration Path

1. **Start**: Use monolithic (`pnpm build`)
2. **Test**: Build separately but deploy together
3. **Migrate**: Deploy to separate domains/CDNs
4. **Scale**: Independent CI/CD pipelines

## Next Steps

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment strategies and examples.

