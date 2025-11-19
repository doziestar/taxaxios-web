# Architecture Documentation

## Overview

This monolithic application follows a **layered architecture** pattern, ensuring clear separation of concerns, maintainability, and scalability.

## Architecture Layers

### 1. Domain Layer (`src/domain/`)

**Purpose**: Contains core business models and entities.

**Responsibilities**:

- Define domain models (User, Transaction, Document, etc.)
- Business rules and validations
- Domain-specific types and interfaces

**Key Principles**:

- No dependencies on other layers
- Pure TypeScript types and interfaces
- Represents the core business logic

**Example**:

```typescript
// domain/models/User.ts
export interface User extends BaseEntity {
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive: boolean;
}
```

### 2. Infrastructure Layer (`src/infrastructure/`)

**Purpose**: Handles external concerns and technical implementations.

**Responsibilities**:

- API client configuration
- Authentication providers
- External service integrations
- Logging and monitoring
- Storage (localStorage, sessionStorage)

**Key Principles**:

- Implements interfaces defined in domain/application layers
- Handles all external dependencies
- Provides abstractions for external services

**Components**:

- `api/client.ts`: Axios-based API client with interceptors
- `auth/AuthProvider.tsx`: Authentication context and provider
- `logger/logger.ts`: Centralized logging utility

### 3. Application Layer (`src/application/`)

**Purpose**: Contains business logic, services, and application state.

**Responsibilities**:

- Business logic orchestration
- State management (Zustand stores)
- Custom React hooks
- Service layer (API calls, data transformation)
- Application-specific validations

**Key Principles**:

- Depends on domain and infrastructure
- Contains reusable business logic
- Manages application state

**Components**:

- `services/`: Business logic services (authService, userService, etc.)
- `stores/`: Zustand state stores
- `hooks/`: Custom React hooks (useApiQuery, useApiMutation)

### 4. Presentation Layer (`src/presentation/`)

**Purpose**: UI components, pages, and user interactions.

**Responsibilities**:

- React components
- Page components
- Layout components
- UI primitives
- Form handling
- User interactions

**Key Principles**:

- Depends on application layer for business logic
- Reusable, composable components
- Presentation logic only

**Structure**:

```
presentation/
├── components/     # Reusable UI components
│   ├── ui/        # Primitive components (Button, Input, etc.)
│   └── ...        # Composite components
├── features/      # Feature-specific pages
│   ├── admin/
│   ├── bank/
│   ├── company/
│   └── user/
├── layouts/       # Layout components
└── pages/         # Standalone pages
```

### 5. Shared Layer (`src/shared/`)

**Purpose**: Shared utilities, types, and constants.

**Responsibilities**:

- Common utilities (formatting, validation)
- Shared TypeScript types
- Application constants
- Helper functions

**Key Principles**:

- No business logic
- Pure utility functions
- Used across all layers

## Data Flow

```
User Interaction
    ↓
Presentation Layer (Components)
    ↓
Application Layer (Hooks/Services)
    ↓
Infrastructure Layer (API Client)
    ↓
External API
```

## State Management

### Client State (Zustand)

- Authentication state: `authStore`
- User preferences
- UI state (modals, sidebars, etc.)

### Server State (React Query)

- API data fetching
- Caching and synchronization
- Background updates

## Routing Strategy

- **Role-based routing**: Each role has its own route prefix

  - `/admin/*` - Admin routes
  - `/bank/*` - Bank routes
  - `/company/*` - Company routes
  - `/user/*` - User routes

- **Protected routes**: `ProtectedRoute` component enforces authentication and role-based access

- **Deployment flexibility**: Supports both monolithic and separate deployments
  - **Monolithic**: Single build with all roles (`pnpm build`)
  - **Separate**: Individual builds per role (`pnpm build:admin`, `pnpm build:bank`, etc.)
  - Each role has its own entry point (`main-{role}.tsx`) and build config
  - Shared code remains reusable across all deployments
  - See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment strategies

## Component Organization

### UI Primitives

Located in `presentation/components/ui/`:

- Button, Input, Card, Table, Alert, etc.
- Highly reusable, styled with Tailwind
- Follow design system patterns

### Feature Components

Located in `presentation/features/[feature]/`:

- Feature-specific pages and components
- Organized by domain/feature
- Can import from shared components

## API Integration

### API Client

- Centralized in `infrastructure/api/client.ts`
- Automatic token injection
- Error handling and normalization
- Request/response interceptors

### Service Layer

- Services in `application/services/`
- Business logic abstraction
- Type-safe API calls
- Error handling

### Custom Hooks

- `useApiQuery`: For GET requests with React Query
- `useApiMutation`: For POST/PUT/DELETE with React Query

## Error Handling

1. **Error Boundaries**: Catch React component errors
2. **API Errors**: Normalized in API client
3. **Validation Errors**: Zod schemas for form validation
4. **User Feedback**: Alert components for error messages

## Styling Strategy

- **Tailwind CSS**: Utility-first CSS framework
- **Design System**: Consistent color palette and spacing
- **Responsive**: Mobile-first approach
- **Dark Mode**: CSS variables for theme support

## Type Safety

- **TypeScript**: Strict mode enabled
- **Zod**: Runtime validation
- **Type Inference**: Leverage TypeScript's inference
- **Path Aliases**: Clean imports with `@` prefix

## Testing Strategy (Future)

- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: Component testing
- **E2E Tests**: Playwright or Cypress
- **Test Location**: Co-located with components

## Performance Optimizations

- **Code Splitting**: Route-based splitting
- **Lazy Loading**: React.lazy for routes
- **Memoization**: React.memo, useMemo, useCallback
- **Bundle Optimization**: Vite's build optimizations

## Security

- **Authentication**: JWT tokens in localStorage
- **Authorization**: Role-based access control
- **Input Validation**: Zod schemas
- **XSS Protection**: React's built-in escaping
- **CSRF**: Handled by backend

## Scalability Considerations

1. **Feature Modules**: Easy to add new features
2. **Service Layer**: Easy to add new services
3. **Component Library**: Reusable components reduce duplication
4. **Type Safety**: Prevents bugs as codebase grows
5. **Layered Architecture**: Easy to refactor and maintain

## Best Practices

1. ✅ Keep components small and focused
2. ✅ Use TypeScript strictly
3. ✅ Follow the layered architecture
4. ✅ Reuse components and utilities
5. ✅ Handle errors gracefully
6. ✅ Use path aliases for imports
7. ✅ Document complex business logic
8. ✅ Keep domain models pure
9. ✅ Abstract external dependencies
10. ✅ Write self-documenting code
