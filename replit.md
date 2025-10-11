# Henrich Liquor - Premium Haitian Cream Liqueur Website

## Overview

This is a luxury brand website for Henrich Liquor (HenRichLiquor), inspired by Henri Christophe—the Haitian king who built the Citadel and defended Haiti's independence. The brand positions itself as more than a liquor company: a liquid symbol of resilience and cultural heritage. Krémétis, the flagship product, is a premium Haitian cream liqueur reimagining traditional Kremas with modern dairy-free coconut cream. The application is built as a full-stack web application with a React frontend and Express.js backend, featuring a sophisticated design system, newsletter subscription functionality, and complete user authentication system.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Framework**: Radix UI components with shadcn/ui
- **Styling**: Tailwind CSS with custom luxury color palette
- **Animations**: Framer Motion for smooth interactions
- **State Management**: TanStack Query for server state management
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom configuration

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints
- **Development**: Hot reload with tsx and Vite integration
- **Production**: Compiled with esbuild for optimal performance

### Database & Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Type-safe database schemas with Zod validation
- **Provider**: Neon Database (serverless PostgreSQL)
- **Development Storage**: In-memory storage for development
- **Migrations**: Drizzle Kit for schema management

## Key Components

### Core Pages
- **Home Page**: Single-page application with multiple sections
  - Hero section with luxury branding and preorder call-to-action
  - Brand story with animated elements
  - Product showcase with "Coming Soon" preorder section
  - Video gallery for brand content
  - Newsletter signup form
  - Contact information footer
- **Authentication Pages**: Complete user management system
  - Login page with email/password authentication
  - Registration page with form validation
  - User session management with secure cookies
  - Password hashing with bcryptjs
- **Preorder Page**: Full customer preorder functionality
  - Comprehensive preorder form with validation
  - Product details and pricing ($89.99 preorder price)
  - Shipping address collection
  - Quantity selection (1-6 bottles)
  - Terms and conditions agreement
  - Age verification (21+)

### UI System
- **Design Language**: Luxury-focused with royal gold accents
- **Typography**: Custom font stack (Playfair Display, Inter, Cormorant Garamond)
- **Color Palette**: Royal gold, champagne, deep burgundy, luxury black
- **Components**: Complete shadcn/ui component library
- **Responsive Design**: Mobile-first approach with breakpoint considerations

### Newsletter System
- **Subscription Management**: Email collection with validation
- **Duplicate Prevention**: Email uniqueness validation
- **User Feedback**: Toast notifications for success/error states
- **Subscriber Analytics**: Count tracking for display

## Data Flow

### Newsletter Subscription Flow
1. User enters name and email in newsletter form
2. Client-side validation using Zod schemas
3. API request to `/api/subscribe` endpoint
4. Server validates data and checks for duplicates
5. Subscriber record created in database
6. Success/error response sent to client
7. Toast notification displayed to user

### Data Validation
- **Shared Schemas**: Zod schemas in `/shared/schema.ts` for type safety
- **Client Validation**: Real-time form validation with React Hook Form
- **Server Validation**: API endpoint validation with error handling
- **Type Safety**: End-to-end TypeScript coverage

## External Dependencies

### Core Libraries
- **UI Framework**: Radix UI primitives with shadcn/ui styling
- **Animation**: Framer Motion for sophisticated animations
- **Database**: Neon Database with Drizzle ORM
- **Form Handling**: React Hook Form with Hookform resolvers
- **Validation**: Zod for schema validation
- **HTTP Client**: TanStack Query for API state management

### Development Tools
- **Build System**: Vite with React plugin
- **TypeScript**: Strict configuration with path mapping
- **Linting**: Implicit through development setup
- **Development**: tsx for TypeScript execution

## Deployment Strategy

### Replit Configuration
- **Environment**: Node.js 20, Web, PostgreSQL 16
- **Development**: `npm run dev` for local development
- **Production Build**: `npm run build` compiles both frontend and backend
- **Production Server**: `npm run start` runs compiled application
- **Port Configuration**: Internal port 5000, external port 80
- **Auto-scaling**: Configured for automatic scaling deployment

### Build Process
1. Frontend build with Vite (outputs to `dist/public`)
2. Backend build with esbuild (outputs to `dist`)
3. Static file serving in production
4. Environment-specific configurations

### Database Setup
- **Development**: In-memory storage for rapid development
- **Production**: PostgreSQL via Neon Database
- **Schema Management**: Drizzle migrations with `npm run db:push`
- **Connection**: Environment variable-based configuration

## Changelog
- June 14, 2025. Initial setup
- June 14, 2025. Corrected brand hierarchy: Henrich Liquor is the brand name, Krémétis is the flagship product
- June 14, 2025. Implemented complete authentication system with login/register pages, session management, and database integration
- June 14, 2025. Fixed production deployment issues and made website publicly accessible at henrichliquor.com
- June 14, 2025. Transformed website to present Krémétis as "coming soon" with complete preorder functionality at $89.99
- June 14, 2025. Repositioned Krémétis as the world's first dairy-free coconut cream liqueur - emphasizing inclusive luxury for vegans and lactose-intolerant individuals while maintaining Haitian heritage
- June 14, 2025. Updated positioning to "the first Royal dairy-free cream liqueur" across all marketing materials and website copy
- June 14, 2025. Updated pricing to $49.99 preorder price (down from $89.99, originally $89.99 retail)
- June 14, 2025. Implemented digital tasting room with ambient sound design using Web Audio API - features Caribbean, distillery, and royal chamber atmospheres with interactive volume controls and comprehensive tasting guide
- June 14, 2025. Integrated custom "Love in the Moment" audio file by user into digital tasting room as featured ambient sound with "ORIGINAL" badge
- June 14, 2025. Added "Rasin Mwen mastered" as second original composition in digital tasting room with "ORIGINAL" badge and emerald color scheme
- June 16, 2025. Implemented complete bottle code verification system with PostgreSQL backend, prize redemption functionality, and interactive frontend interface with sample test codes
- June 16, 2025. Fixed database connection issues by switching from WebSocket to HTTP-based Neon connection for better reliability
- June 16, 2025. Optimized website performance for 1000+ daily visitors with gzip compression, rate limiting, PostgreSQL session storage, API response caching, and HTTP cache headers for static assets
- June 16, 2025. Updated expected delivery timeline from Spring 2025 to Summer 2025 across product showcase and preorder pages
- June 16, 2025. Updated contact information: email to general@henrichliquor.com, phone to (213) 649-3133, and location to Los Angeles, CA
- June 16, 2025. Added dedicated product page with comprehensive Krémétis details, specifications, tasting notes, and enhanced navigation from main product showcase
- October 11, 2025. Major brand reposition: Emphasized Henri Christophe as brand inspiration - HenRichLiquor now positioned as "liquid symbol of resilience" honoring the Haitian king who built the Citadel and defended independence. Updated all website content (hero, brand story, product pages, footer) to reflect this cultural heritage narrative while keeping Krémétis as the flagship product representing "heritage reborn"

## User Preferences

Preferred communication style: Simple, everyday language.
Brand positioning: HenRichLiquor is inspired by Henri Christophe, the Haitian king who built the Citadel and defended Haiti's independence. The brand is more than a liquor company—it's a liquid symbol of resilience and cultural heritage. Krémétis (flagship product) reimagines traditional Haitian Kremas as "heritage reborn" with modern dairy-free coconut cream.
Tone: Premium yet soulful, evoking pride, luxury, and strength while honoring the past and creating a new legacy.
Authentication system: Full customer registration and login functionality with PostgreSQL backend