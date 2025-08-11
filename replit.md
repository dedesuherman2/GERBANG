# Gerbang Astral - Content Platform

## Overview

Gerbang Astral is a content platform built as a full-stack web application that provides users with access to videos, podcasts, and merchandise. The platform features user authentication through Replit's OAuth system and offers a mobile-first interface with a content discovery system. The application is structured as a monorepo with a React frontend, Express.js backend, and PostgreSQL database using Drizzle ORM.

## Recent Changes (January 2025)

**Dashboard Integration with YouTube API:**
- Updated carousel slideshow with 5 specific user-provided images from Imgur
- Integrated all video sections (Video Recommendations, Video Popular, Short Popular, Podcast) with live YouTube data from Google Apps Script API
- Added interactive hover effects, loading states, and error handling for all video components
- Implemented clickable video thumbnails that open YouTube videos in new tabs
- Added category badges and appropriate icons for different content types (play, microphone, etc.)
- Enhanced mobile-responsive design with smooth animations and transitions

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built with React and TypeScript using modern patterns:
- **Component Structure**: Utilizes shadcn/ui component library with Radix UI primitives for consistent UI elements
- **State Management**: React Query (@tanstack/react-query) for server state management with custom query client configuration
- **Routing**: Wouter for lightweight client-side routing with authentication-based route protection
- **Styling**: Tailwind CSS with CSS variables for theming, configured with neutral color scheme
- **Build System**: Vite for development and production builds with custom alias configuration

### Backend Architecture
The server follows RESTful API patterns with Express.js:
- **API Structure**: Route-based organization with middleware for authentication and logging
- **Authentication**: Replit OAuth integration using OpenID Connect with Passport.js strategy
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **Error Handling**: Centralized error handling middleware with status code management
- **Development**: Hot reloading with Vite middleware integration

### Data Storage Solutions
The application uses PostgreSQL with Drizzle ORM for type-safe database operations:
- **Database Schema**: Defined in shared schema with tables for users, sessions, videos, podcasts, merchandise, and playlists
- **ORM Configuration**: Drizzle with Neon serverless PostgreSQL connection pooling
- **Migrations**: Drizzle Kit for schema management and database migrations
- **Data Access**: Repository pattern with storage interface abstraction

### Authentication and Authorization
Implements Replit's OAuth system for user authentication:
- **OAuth Provider**: Replit OpenID Connect with automatic user provisioning
- **Session Security**: HTTP-only cookies with secure session storage in PostgreSQL
- **Route Protection**: Middleware-based authentication checks for protected API endpoints
- **User Management**: Automatic user creation and profile synchronization from OAuth provider

### External Dependencies
- **Database**: Neon PostgreSQL for serverless database hosting
- **Authentication**: Replit OAuth for user identity and access management
- **CDN**: External image hosting via Unsplash for content thumbnails and media assets
- **Fonts**: Google Fonts (Inter) for consistent typography
- **Icons**: Font Awesome for UI iconography
- **UI Components**: Radix UI primitives for accessible component foundations