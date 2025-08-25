# Overview

Rotaract Club NIET is a full-stack web application built for a Rotaract club organization. The application serves as a digital platform for community service management, member registration, and club communications. It features a modern React frontend with a Node.js/Express backend, designed to handle club operations including member registration, contact management, and content presentation.

The application showcases the club's activities, services, and organizational structure while providing functionality for prospective members to register and visitors to get in touch with the club.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessible, modern interface components
- **Styling**: TailwindCSS with custom CSS variables for theming, including Rotaract-specific color schemes
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and API calls
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for registration and contact management
- **Development**: Custom Vite integration for hot module replacement in development
- **Error Handling**: Centralized error handling middleware with structured error responses

## Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured for production (via Neon Database serverless)
- **Development Storage**: In-memory storage implementation for local development
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple

## Authentication and Authorization
The application currently implements a basic user system with:
- User schema defined with username/password fields
- Session management infrastructure in place
- Storage interfaces prepared for user authentication (currently using in-memory storage for development)

## Data Models
- **Users**: Basic user management with username and password
- **Registrations**: Member registration system capturing personal details, academic information, and motivation
- **Contact Messages**: Contact form submissions with name, email, subject, and message fields
- **Shared Schema**: Common TypeScript types and Zod validation schemas used across frontend and backend

## External Dependencies

### Third-party Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Replit**: Development environment integration with custom Vite plugins

### UI and Styling Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Custom font integration (Inter, DM Sans, Geist Mono)

### Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESLint**: Code quality and consistency
- **PostCSS**: CSS processing with Autoprefixer

### Form and Validation
- **React Hook Form**: Performant form handling
- **Zod**: Runtime type validation and schema definition
- **@hookform/resolvers**: Integration between React Hook Form and Zod

The architecture follows a monorepo structure with shared TypeScript types and schemas, enabling type safety across the entire application stack while maintaining clear separation between frontend and backend concerns.