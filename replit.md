# Fantasy Sports Score Calculator

## Overview

A fantasy sports score calculator application that allows users to input player statistics and calculate fantasy points based on configurable scoring rules. The app currently supports basketball and baseball scoring systems with interactive stat inputs, real-time score calculation, and visual score breakdowns using charts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React useState for local state
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for smooth transitions
- **Charts**: Recharts for data visualization (pie charts for score breakdowns)
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **Build**: esbuild for server bundling, Vite for client bundling
- **Development**: tsx for TypeScript execution

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (via Neon serverless driver)
- **Schema Location**: `shared/schema.ts`
- **Migrations**: `./migrations` directory

### Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/   # UI components (shadcn/ui + custom)
│   │   ├── pages/        # Route pages (Dashboard, BaseballPage)
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── static.ts     # Static file serving (production)
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between client/server
│   └── schema.ts     # Database schema
└── script/           # Build scripts
```

### Design Patterns
- **Component Architecture**: Atomic design with reusable UI primitives
- **API Communication**: Fetch-based with centralized query client
- **Theming**: Dark mode by default with CSS variables for customization
- **Typography**: Custom font stack (Outfit, Plus Jakarta Sans, JetBrains Mono)

## External Dependencies

### UI Framework
- **Radix UI**: Headless UI primitives for accessibility
- **shadcn/ui**: Pre-styled component library
- **Lucide React**: Icon library

### Database
- **@neondatabase/serverless**: PostgreSQL client for serverless environments
- **drizzle-orm**: Type-safe ORM
- **drizzle-kit**: Database migration tooling
- **connect-pg-simple**: PostgreSQL session store

### Development
- **Vite**: Frontend build tool with HMR
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Fast JavaScript bundler for production

### Visualization
- **Recharts**: React charting library for score breakdowns
- **Framer Motion**: Animation library

### Form Handling
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Validation resolvers
- **zod**: Schema validation