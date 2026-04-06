# DwiLive Project Context

Real-time chat application built with a modern TypeScript full-stack architecture.

## 🏗️ Architecture & Tech Stack

### Monorepo Structure (pnpm + Turborepo)
- **`packages/server`**: 
    - Node.js / Express / TypeScript.
    - **Database**: MongoDB (Mongoose).
    - **Real-time**: Socket.io.
    - **Documentation**: OpenAPI (REST) & AsyncAPI (WebSockets).
    - **Patterns**: Controller-Service-Mapper architecture.
- **`packages/client`**: 
    - React / Vite / TypeScript.
    - **UI**: Tailwind CSS + Shadcn UI.
    - **State**: Zustand (`useAuthStore`).
    - **Patterns**: Feature-based structure with a `core` layer for API and hooks.
- **`packages/shared`**: 
    - Shared Zod schemas, Types, and Constants.
    - Ensures type-safety across the entire stack.

## 🛠️ Standards & Conventions
- **Type Safety**: Always use `@dwilive/shared` for cross-package types and validation.
- **Components**: Follow Shadcn UI patterns. New components should be placed in `packages/client/src/components/ui`.
- **API**: Use Mappers in the backend to ensure consistent response shapes.
- **Real-time**: Use the Zod-validated socket middleware for all events.

## 🚀 Roadmap & Progress

### Phase 1: Foundation (Current)
- [x] Backend Core Logic (Auth, Users, Conversations).
- [x] Socket.io integration with Zod validation.
- [x] Shared package setup.
- [x] Frontend Initialization (Tailwind, Shadcn).
- [x] Design Token Configuration (Colors, Typography, Spacing).
- [x] Architectural Restructuring (Clean Architecture + FDD).

### Phase 2: Core Features
- [ ] Authentication Flow (Login/Register UI).
- [ ] Real-time Chat Interface.
- [ ] User Search & Contacts.
- [ ] Conversation Management.

### Phase 3: Polishing & Deployment
- [ ] Rich Media Support.
- [ ] Push Notifications.
- [ ] Production Build Optimization.

## 📍 Current Task
**Branch**: `feature/frontend/configure-design-tokens`
Refining the DwiLive brand identity by customizing Tailwind design tokens to move away from default Shadcn styles.
