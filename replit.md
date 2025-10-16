# Espresso Step Counter

## Overview

Espresso Step Counter is a daily step tracking web application with a coffee-themed aesthetic. Users can track their daily steps, set customizable goals, view progress through an interactive circular progress display, and review their step history. The application features a warm, energizing design based on Material Design principles with custom coffee-inspired theming.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- **React 18+** with TypeScript for type-safe component development
- **Vite** as the build tool and development server with hot module replacement
- **Wouter** for lightweight client-side routing (single-page application with Home and NotFound routes)

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom configuration
- Design follows Material Design principles with coffee-themed color palette
- Supports both dark mode (primary) and light mode themes
- Custom fonts: Inter (primary), Poppins (display numbers), loaded from Google Fonts

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Custom query client configuration with infinite stale time and disabled automatic refetching
- Local React state for UI interactions and temporary form data

**Key Design Patterns**
- Component composition with custom hooks (useToast, useTheme, useIsMobile)
- Context providers for theme management (ThemeProvider with localStorage persistence)
- Responsive design with mobile-first approach using Tailwind breakpoints

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript running on Node.js
- ESM module system throughout the application
- Custom middleware for request logging with duration tracking and JSON response capture

**API Design**
- RESTful API endpoints under `/api` prefix
- Endpoints:
  - `GET /api/steps/today` - Fetch or create today's step record
  - `GET /api/steps` - Retrieve all step records
  - `POST /api/steps/update-steps` - Update step count for a specific date
  - `POST /api/steps/update-goal` - Update daily goal for a specific date
- Input validation using Zod schemas with proper error handling

**Development Setup**
- Vite integration in development mode with middleware mounting
- Static file serving in production from built assets
- Custom error handling middleware for consistent error responses

### Data Storage Solutions

**Database Schema**
- **Drizzle ORM** configured for PostgreSQL with schema-first approach
- Table: `step_records`
  - `id` (UUID primary key, auto-generated)
  - `date` (text, unique, ISO date string format)
  - `steps` (integer, default 0)
  - `goal` (integer, default 10,000)
- Type safety through Drizzle's TypeScript inference

**Storage Abstraction**
- `IStorage` interface defines data access contract
- `MemStorage` implementation provides in-memory storage for development/testing
- Storage operations are async to maintain compatibility with database implementations
- Records are automatically created with default values when accessing non-existent dates

**Rationale**: The storage abstraction allows the application to run without a database initially while maintaining the ability to swap in a PostgreSQL-backed implementation later without changing business logic.

### External Dependencies

**Core Libraries**
- **@neondatabase/serverless** - PostgreSQL client compatible with Neon serverless database
- **drizzle-orm** and **drizzle-kit** - Type-safe ORM and migration tools
- **connect-pg-simple** - PostgreSQL session store (configured but not actively used)

**UI Component Dependencies**
- **@radix-ui/** packages - Unstyled, accessible component primitives (accordion, dialog, dropdown, slider, etc.)
- **@tanstack/react-query** - Server state management
- **date-fns** - Date manipulation and formatting
- **lucide-react** - Icon library
- **embla-carousel-react** - Carousel functionality
- **cmdk** - Command palette component

**Form & Validation**
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Validation resolver integration
- **zod** - Schema validation library
- **drizzle-zod** - Zod schema generation from Drizzle schemas

**Styling**
- **tailwindcss** with **autoprefixer** via PostCSS
- **class-variance-authority** - Type-safe variant styling
- **clsx** and **tailwind-merge** - Conditional className utilities

**Development Tools**
- **@replit/** plugins - Vite plugins for Replit-specific features (error overlay, cartographer, dev banner)
- **tsx** - TypeScript execution for development server
- **esbuild** - Fast JavaScript bundler for production builds

**Design System Configuration**
- Custom color palette with HSL values for both light and dark themes
- Coffee-themed colors: espresso backgrounds, caramel browns, crema gold accents
- Extended Tailwind configuration with custom border radii and color variables
- CSS custom properties for dynamic theming and elevation effects