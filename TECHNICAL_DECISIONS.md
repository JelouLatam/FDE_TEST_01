# Technical Decisions

## Candidate Information

| Field | Value |
|-------|-------|
| **Name** | Oscar Alatrista |
| **Date Started** | 07/12/2025 |
| **Date Completed** | 08/12/2025 |
| **Total Time Spent** | ~10 Hours |

---

## Summary

I built a production-ready **Client Portal** designed to facilitate communication between Admins and Clients through Project tracking and Comments. My main technical choices were **NestJS** for a strictly structured, scalable backend and **Next.js** for a high-performance, SEO-friendly frontend, connected via a strictly typed **Prisma ORM** layer.

---

## Technology Stack

### Backend

| Component | Choice | Why? |
|-----------|--------|------|
| Framework | **NestJS** | Provides a highly scalable, opinionated architecture with built-in Dependency Injection, enforcing strict separation of concerns for better maintainability. |
| Database | **PostgreSQL** | Industry standard for relational data (ACID compliance), essential for the structured relationships (Users-Projects-Comments). |
| ORM | **Prisma** | Superior Developer Experience (DX) with auto-generated TypeScript types, ensuring end-to-end type safety compared to TypeORM. |

### Frontend

| Component | Choice | Why? |
|-----------|--------|------|
| Framework | **Next.js 14** | Selected for the robust **App Router** (File-based routing) and build optimizations. We leverage Client Components for a dynamic, SPA-like experience while maintaining the benefits of a modern React framework. |
| State Management | **TanStack Query** | Efficiently manages server state (caching, deduping, background refetching) without the boilerplate of Redux. |
| Styling | **Tailwind CSS** | Utility-first approach allowed for rapid UI development and easy implementation of the Mobile-First design. |

---

## Infrastructure Strategy

**Demonstrating Versatility**: Unlike the previous challenge where I utilized a consolidated AWS ecosystem (EC2, Lambda, CloudWatch), for this project I intentionally selected platform-specific solutions to demonstrate versatility in adapting to modern PaaS environments:
*   **Frontend (Vercel)**: Chosen for its native optimization with Next.js (Edge Network).
*   **Backend (Render)**: Chosen for zero-downtime deployments and ease of container orchestration. *Note: For a mission-critical production environment, strictly serverless platforms like Render Free Tier may encounter "Cold Starts". For lower latency requirements, I would consider paaS solutions like **Railway** or **Heroku (Standard)** which offer persistent dynos.*
*   **Database (Neon/Postgres)**: Selected for serverless scaling capabilities.

---

## Architecture Decisions

### Backend Structure

I implemented a **Modular Monolith** architecture. The code is organized by **Domain Modules** (`Auth`, `Projects`, `Comments`) rather than technical layers. Inside each module, I followed the strict **Repository Pattern**:
*   **Controller**: Handles HTTP requests/responses and DTO validation.
*   **Service**: Contains all business logic.
*   **Repository**: Abstraction layer for direct database access (Prisma), making the service logic testable and DB-agnostic.
*   **Query Optimization**: Leveraged Prisma's `include` API (e.g., fetching Projects with their Clients in `ProjectsRepository.findAllForAdmin`) to execute efficient JOINs and prevent **N+1 query problems**.
*   **Scalability**: Implemented **Server-Side Pagination** (Limit/Offset) for all list endpoints to ensure consistent performance (`O(1)` memory usage) regardless of dataset growth.

### Frontend Structure

I separated the View layer from the Data layer using a dedicated **Service Layer Pattern**:
*   **Services (`src/services`)**: Pure TypeScript files handling Axios API calls.
*   **Hooks (`src/hooks`)**: Custom React Hooks wrapping TanStack Query logic (`useProjects`, `useAuth`) to expose data to components.
*   **Components**: Presentation-only components that consume hooks.
This separation allows for easy unit testing of logic and cleaner components.

### Database Design

The schema is normalized to 3NF where possible:
*   **Users**: Central entity with a generic `role` enum (`ADMIN` | `CLIENT`).
*   **Projects**: Linked to a specific Client User. Includes status enums for workflow control.
*   **Comments**: Linked to both a Project and an Author (User), enabling threaded conversations.
*   *Decision*: I used **UUIDs** (`@default(uuid())`) for all primary keys to ensure global uniqueness and prevent ID enumeration attacks. Foreign key constraints are enforced to maintain rigorous data integrity.

---

## Security

*   **Authentication**: Implemented **JWT** but rejected `localStorage`. Used **HttpOnly Cookies** to store tokens, making them inaccessible to client-side JS (XSS mitigation).
*   **Authorization**: Created custom **RBAC Guards** (`JwtAuthGuard`, `RolesGuard`) in NestJS to protect routes. Clients can only view *their* assigned projects (validated at the Service level).
*   **Input Validation**: Used `class-validator` and DTOs to strip and validate all incoming request bodies.

---

## Challenges

**1. Mobile Navigation Overlay**
*   *Challenge*: The custom mobile menu was pushing content down instead of overlaying it, breaking the layout flow.
*   *Solution*: Implemented an `absolute` positioning strategy with `z-index` and a `relative` container in CSS/Tailwind to create a proper modal-like dropdown experience.

**2. Type Safety across boundaries**
*   *Challenge*: syncing backend DTOs with Frontend interfaces.
*   *Solution*: Manually maintained strict TypeScript interfaces in the Frontend (`src/types`) that mirror the Prisma generated types.

**3. Cross-Domain Cookie Authentication (CORS)**
*   *Challenge*: Authenticating users between Next.js on Vercel and NestJS on Render involves third-party cookie restrictions in modern browsers.
*   *Solution*: Configured strict CORS whitelisting and set cookie attributes to `SameSite: 'none'; Secure: true` to allow secure cross-site credential passing.

---

## Trade-offs

*   **Real-time Updates**: I implemented standard polling/refetching via React Query. With more time, I would implement **SSE** for instant comment appearing without user interaction.
*   **E2E Testing Depth**: While I set up the environment, I focused on unit testing the critical path. With more time, I would add comprehensive Cypress/Playwright suites covering every edge case.
*   **Shared Types**: Currently types are duplicated. In a monorepo workspace (Nx/Turbo), I would share the DTOs directly between BE and FE.
*   **Database Schema Synchronization**:
    *   *Decision*: Used `prisma db push` for the deployment pipeline instead of `prisma migrate deploy`.
    *   *Rationale*: For this MVP / Green-field phase, `db push` allows for rapid iteration without the overhead of managing migration history files. In a mature production environment with live user data, I would strictly switch to `prisma migrate` to ensure schema integrity and version control.

---

## Resources Used

*   **Official Documentation**: NestJS, Next.js, Prisma, and Tailwind CSS docs.
*   **TanStack Query Guides**: Best practices for query invalidation and optimistic updates.
*   **GitHub Actions**: Reference for CI/CD workflow syntax.
