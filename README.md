# Client Portal FDE Challenge

A production-ready Client Portal application engineered with **Scalability**, **Security**, and **Developer Experience** in mind. Designed to demonstrate a Forward Deployed Engineer's ability to deliver robust full-stack solutions under strict timelines.

![Build Status](https://img.shields.io/github/actions/workflow/status/OssFit/FDE_TEST_01/ci.yml?branch=submission/oscar-alatrista)
[![Coverage Status](https://coveralls.io/repos/github/OssFit/FDE_TEST_01/badge.svg?branch=main)](https://coveralls.io/github/OssFit/FDE_TEST_01?branch=main)

## 🚀 Live Demo

Experience the application in a production environment:

| Application | URL |
| :--- | :--- |
| **Frontend App** | [https://fde-challenge.vercel.app/](https://fde-challenge.vercel.app) |
| **API Documentation** | [https://fde-test-01.onrender.com/api/docs](https://fde-test-01.onrender.com/api/docs) |

> ⚠️ **Demo Note**: The backend is hosted on Render's Free Tier. Please allow **30-50 seconds** for the initial request (Login) to wake up the server. Subsequent requests will be instant.

### 🔑 Test Credentials

| Role | Email | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@test.com` | `123` | Full access, User Management, Analytics |
| **Client** | `client@test.com` | `123` | View assigned projects, Commenting |

## 🛠️ Tech Stack

Built with a modern, type-safe, and high-performance stack:

### **Backend (Robustness & Scale)**
![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![Postgres](https://img.shields.io/badge/postgres-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)

### **Frontend (Performance & UX)**
![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TanStack Query](https://img.shields.io/badge/-TanStack%20Query-FF4154?style=for-the-badge&logo=react-query&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Axios](https://img.shields.io/badge/axios-671ddf?style=for-the-badge&logo=axios&logoColor=white)

### **DevOps & Infrastructure**
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/github%20actions-%232671E5.svg?style=for-the-badge&logo=githubactions&logoColor=white)
![Render](https://img.shields.io/badge/Render-%46E3B7.svg?style=for-the-badge&logo=render&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

## ⚡ Quick Start (Local Development)

The entire stack (PostgreSQL, NestJS, React) is containerized. You only need Docker.

```bash
# 1. Clone the repository
git clone https://github.com/oscar-alatrista/fde-test-01.git
cd fde-test-01

# 2. Start services
docker-compose up
```

**Once running:**
*   **Frontend**: http://localhost:3001
*   **Backend API**: http://localhost:3000/api
*   **Swagger Docs**: http://localhost:3000/api/docs

## 🏆 Key Engineering Decisions

This project implements industry-standard patterns to ensure maintainability and security.

### 🛡️ Security First
*   **HttpOnly Cookies**: Session tokens are stored in secure, HttpOnly cookies instead of LocalStorage to mitigate XSS attacks.
*   **Strict CORS**: Configured to allow credentials only from trusted origins (Vercel/Localhost).
*   **RBAC Guards**: Custom NestJS Guards ensuring strict data isolation between Admins and Clients.

### 🏗️ Architecture & Performance
*   **Modular Backend**: Organized by Domain Modules (Auth, Projects, Comments) rather than technical layers, following Domain-Driven Design principles.
*   **Repository Pattern**: Decoupled business logic (Services) from data access (Prisma), enabling easier testing and potential ORM swaps.
*   **Optimized Queries**: Designed with Prisma `include` to prevent N+1 query problems.
*   **Scalability**: Architected for Server-Side Pagination and Real-Time features (Detailed implementation strategy available in `ANALYSIS.md`).

### 🎨 Frontend Experience
*   **Service Layer Pattern**: API logic is completely decoupled from React Components/Hooks for better testability.
*   **TanStack Query**: Implemented for efficient caching, deduping requests, and automatic background refetching.
*   **Mobile-First Design**: Fully responsive UI built with Tailwind CSS.

## 🧪 Testing Strategy

The project prioritizes tests against a real database environment to guarantee system reliability.

```bash
# Run Unit Tests
cd backend
npm run test
```

## 📚 Documentation

Detailed breakdown of the thought process behind this solution:

*   [**📄 TECHNICAL_DECISIONS.md**](./TECHNICAL_DECISIONS.md) - Deep dive into stack choices, infrastructure (PaaS vs IaaS), and security trade-offs.
*   [**📊 ANALYSIS.md**](./ANALYSIS.md) - Responses to the performance analysis and real-time feature request.
*   [**Backend README**](./backend/README.md) & [**Frontend README**](./frontend/README.md) - Specific setup guides.

## CI/CD Pipeline

This repository includes a GitHub Actions workflow that automatically:
1.  Installs dependencies.
2.  Lints the codebase.
3.  Runs the test suite.
4.  Uploads coverage reports to Coveralls.
5.  **Continuous Deployment (CD)**: Automatically deploys the **Frontend to Vercel** and **Backend to Render** upon successful merge to `main`.

---

Built by **Oscar Alatrista** — Forward Deployed Engineer Candidate
