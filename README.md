# TaxAxios Unified Platform

A robust, monolithic web application built with React, TypeScript, and modern best practices.

## Architecture

This application follows a **layered architecture** pattern:

```
src/
├── domain/           # Domain models and business entities
├── infrastructure/   # External concerns (API, auth, storage)
├── application/      # Business logic, services, hooks, stores
├── presentation/     # UI components, pages, layouts
└── shared/           # Shared utilities, types, constants
```

### Layer Responsibilities

- **Domain**: Core business models and types
- **Infrastructure**: API clients, authentication, external services
- **Application**: Business logic, state management, reusable hooks
- **Presentation**: React components, pages, layouts
- **Shared**: Common utilities, types, and constants

## Features

- ✅ Role-based access control (Admin, Bank, Company, User)
- ✅ Protected routes with authentication
- ✅ Reusable component library
- ✅ Type-safe API client with interceptors
- ✅ State management with Zustand
- ✅ React Query for server state
- ✅ Tailwind CSS for styling
- ✅ TypeScript throughout
- ✅ Error boundaries
- ✅ Responsive design

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm 10+

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

### Build

```bash
pnpm build
```

### Environment Variables

Create a `.env` file in the root:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## Project Structure

```
app/
├── src/
│   ├── domain/
│   │   └── models/          # Domain entities
│   ├── infrastructure/
│   │   ├── api/             # API client
│   │   └── auth/            # Authentication
│   ├── application/
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # Business logic services
│   │   └── stores/          # State management
│   ├── presentation/
│   │   ├── components/      # Reusable UI components
│   │   ├── features/        # Feature-specific pages
│   │   ├── layouts/         # Layout components
│   │   └── pages/           # Page components
│   └── shared/
│       ├── constants/       # App constants
│       ├── types/           # Shared types
│       └── utils/           # Utility functions
├── public/
└── package.json
```

## Code Organization Principles

1. **Separation of Concerns**: Each layer has a clear responsibility
2. **Reusability**: Components and utilities are designed to be reused
3. **Type Safety**: TypeScript throughout for better DX and fewer bugs
4. **Dependency Injection**: Services are injected, not hardcoded
5. **Single Responsibility**: Each module/function does one thing well

## Adding New Features

1. **Domain Model**: Define types in `domain/models/`
2. **API Service**: Create service in `application/services/`
3. **UI Component**: Build components in `presentation/components/`
4. **Page**: Create page in `presentation/features/[feature]/pages/`
5. **Route**: Add route in `App.tsx`

## Best Practices

- Use TypeScript strictly
- Follow the layered architecture
- Keep components small and focused
- Use React Query for server state
- Use Zustand for client state
- Write reusable, composable components
- Handle errors gracefully
- Validate inputs with Zod
- Use path aliases for imports

## License

Private - TaxAxios Platform

