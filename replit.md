# Overview

This is a personal portfolio website built as a full-stack MERN application. The project showcases a developer's skills, projects, and resume through a modern, responsive web interface. The application features a single-page design with smooth scrolling navigation, contact forms, and project showcases. It's structured as a monorepo with separate client and server directories, using a shared schema for type safety.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **State Management**: TanStack React Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Modular UI components organized by feature (hero, about, projects, resume, contact sections)

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: TSX for development server with hot reloading
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) and interface for future database integration
- **API Design**: RESTful API structure with `/api` prefix for all endpoints

## Data Storage Strategy
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless database provider
- **Schema Management**: Shared schema definitions between client and server using Drizzle-Zod for validation
- **Current Implementation**: In-memory storage for development with easy migration path to PostgreSQL

## Development Workflow
- **Build Process**: Separate build commands for client (Vite) and server (esbuild)
- **Development Server**: Integrated development setup with Vite middleware for seamless full-stack development
- **Type Safety**: Shared types between client and server through common schema definitions
- **Path Aliases**: Configured TypeScript path mapping for clean imports

# External Dependencies

## UI and Styling
- **shadcn/ui**: Complete component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Radix UI**: Accessible, unstyled UI primitives for complex components
- **Lucide React**: Icon library for consistent iconography

## State Management and Data Fetching
- **TanStack React Query**: Server state management, caching, and synchronization
- **React Hook Form**: Form handling with validation support

## Database and Storage
- **Neon Database**: Serverless PostgreSQL provider for production database
- **Drizzle ORM**: Type-safe database toolkit with migration support
- **Drizzle-Kit**: Command-line companion for schema management and migrations

## Development Tools
- **Vite**: Build tool with development server and production optimization
- **TypeScript**: Static type checking across the entire codebase
- **ESBuild**: Fast bundler for server-side code compilation
- **PostCSS**: CSS processing with Tailwind CSS integration

## Deployment and Hosting
- **Replit Integration**: Development environment optimized for Replit platform
- **Environment Variables**: Database connection and configuration management
- **Static Asset Serving**: Integrated static file serving for production builds