# Quick Start Guide

## Installation

```bash
cd web/app
pnpm install
```

## Environment Setup

Create a `.env` file in the root of the `app` directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_ENV=development
```

## Development

Start the development server:

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## Building for Production

```bash
pnpm build
```

The built files will be in the `dist` directory.

## Project Structure Overview

```
app/
├── src/
│   ├── domain/          # Business models
│   ├── infrastructure/  # API, auth, external services
│   ├── application/     # Business logic, hooks, stores
│   ├── presentation/    # UI components and pages
│   └── shared/          # Utilities and constants
├── public/              # Static assets
└── package.json
```

## Key Features

- ✅ Role-based authentication (Admin, Bank, Company, User)
- ✅ Protected routes
- ✅ Reusable component library
- ✅ Type-safe API client
- ✅ State management (Zustand + React Query)
- ✅ Tailwind CSS styling
- ✅ Error boundaries
- ✅ Responsive design

## Adding a New Feature

1. **Create domain model** (if needed):
   ```typescript
   // src/domain/models/YourModel.ts
   export interface YourModel extends BaseEntity {
     // properties
   }
   ```

2. **Create service**:
   ```typescript
   // src/application/services/yourService.ts
   class YourService {
     async getData() {
       return apiClient.get('/your-endpoint')
     }
   }
   ```

3. **Create page component**:
   ```typescript
   // src/presentation/features/your-feature/pages/YourPage.tsx
   export function YourPage() {
     return <div>Your content</div>
   }
   ```

4. **Add route** in `src/App.tsx`

## Common Tasks

### Adding a New UI Component

Create in `src/presentation/components/ui/`:

```typescript
import { cn } from '@shared/utils/cn'

export function YourComponent({ className, ...props }) {
  return <div className={cn('base-styles', className)} {...props} />
}
```

### Making an API Call

```typescript
import { useApiQuery } from '@application/hooks'

function MyComponent() {
  const { data, isLoading } = useApiQuery(['users'], '/users')
  
  if (isLoading) return <div>Loading...</div>
  return <div>{data?.data}</div>
}
```

### Using Forms

```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema } from '@shared/utils/validation'

function LoginForm() {
  const form = useForm({
    resolver: zodResolver(loginSchema),
  })
  
  // form logic
}
```

## Troubleshooting

### Port already in use
Change the port in `vite.config.ts`:
```typescript
server: {
  port: 3001, // or any available port
}
```

### Type errors
Run type checking:
```bash
pnpm type-check
```

### Linting issues
Fix automatically:
```bash
pnpm lint:fix
```

## Next Steps

1. Connect to your backend API
2. Implement authentication flow
3. Add more features as needed
4. Customize styling and branding
5. Add tests

For more details, see [README.md](./README.md) and [ARCHITECTURE.md](./ARCHITECTURE.md)

