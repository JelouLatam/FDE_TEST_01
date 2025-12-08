# Client Portal Frontend

A modern, responsive web application built with Next.js for the Client Portal. This frontend interacts with the backend API to provide a seamless user experience for managing projects, comments, and dashboards.

## 🚀 Technologies

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Language**: TypeScript
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **State Management / Data Fetching**: [TanStack Query](https://tanstack.com/query/latest) (React Query)
*   **HTTP Client**: Axios
*   **Icons**: Heroicons (via Tailwind)

## 📂 Project Structure

The project follows a component-based architecture with a dedicated service layer for API interactions.

```
src/
├── app/               # Next.js App Router (Pages & Layouts)
│   ├── login/         # Login Page
│   ├── register/      # Registration Page
│   ├── projects/      # Project Management Pages (List, Detail, Create, Edit)
│   ├── globals.css    # Global styles & Tailwind directives
│   └── layout.tsx     # Root Layout (Providers, etc.)
├── components/        # Reusable UI Components
│   ├── Navbar.tsx
│   ├── ProjectCard.tsx
│   └── ...
├── services/          # API Service Layer (Abstracts Axios calls)
│   ├── auth.service.ts
│   ├── projects.service.ts
│   └── ...
├── hooks/             # Custom React Hooks (react-query + services)
│   ├── useProjects.ts
│   ├── useAuth.ts
│   └── ...
├── context/           # React Context Providers
│   └── AuthContext.tsx # Authentication State
└── lib/               # Utilities & Axios configuration
```

### Key Architectural Concepts

1.  **Service Layer** (`src/services/`):
    *   Centralizes all API interaction logic.
    *   Components and Hooks do **not** use `axios` directly; they import methods from `*Service`.
    *   *Example*: `projectsService.getAll()` handles the `GET /projects` request.

3.  **Custom Hooks** (`src/hooks/`):
    *   Bridge the gap between Components and Services using **TanStack Query**.
    *   Handle loading states, caching, and error management.
    *   *Example*: `useProjects` handles paginated data fetching (`page`, `limit`) and state management.

4.  **Components**:
    *   Presentation-only components.
    *   *Example*: `ProjectsPage.tsx` implements pagination controls (Previous/Next) based on metadata from `useProjects`.

3.  **Authentication**:
    *   Handled via `AuthContext`.
    *   Uses HttpOnly cookies (managed automatically by the browser/axios) for secure session management.

## 🛠️ Setup & Installation

### Prerequisites
*   Node.js (v18+)
*   Docker (Everything runs via the root docker-compose)

### Running with Docker

The frontend runs automatically as part of the full stack:

```bash
# In the root directory of the repository
docker-compose up
```

Access the application at **http://localhost:3001**.

### Local Development

1.  **Install Dependencies**:
    ```bash
    cd frontend
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env.local` file if you need to override defaults (e.g., API URL).
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:3000/api
    ```

3.  **Start Development Server**:
    ```bash
    npm run dev
    ```

## 🎨 Theme & Styling

The application uses a semantic color system defined in `tailwind.config.ts` and `globals.css`. It supports a "Slate & Violet" theme, ensuring a modern, premium look.

## 🧪 Linting

To check for code quality issues:

```bash
npm run lint
```
