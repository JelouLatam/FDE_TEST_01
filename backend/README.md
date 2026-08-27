# Client Portal API

A robust REST API built with NestJS for the Client Portal application. This backend manages users, projects, comments, and dashboard statistics, providing a secure and scalable foundation for the frontend.

## 🚀 Technologies

*   **Framework**: [NestJS](https://nestjs.com/)
*   **Database**: PostgreSQL
*   **ORM**: [Prisma](https://www.prisma.io/)
*   **Authentication**: JWT (JSON Web Tokens) with HttpOnly cookies
*   **Documentation**: Swagger (OpenAPI)
*   **Containerization**: Docker & Docker Compose

## 📂 Project Structure

The project follows a modular architecture using a strict **Layered Architecture** (Controller-Service-Repository) to ensure Separation of Concerns (SoC).

```
src/
├── modules/
│   ├── auth/
│   │   ├── controllers/   # Handles HTTP requests (endpoints)
│   │   ├── services/      # Business logic
│   │   ├── repositories/  # Database access (Prisma)
│   │   └── strategies/    # JWT/Passport strategies
│   ├── projects/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── repositories/
│   ├── comments/
│   └── dashboard/
├── prisma/               # Database schema and seeds
└── main.ts               # Application entry point
```

### Architectural Layers

Each module uses the following layers:

1.  **Controllers** (`*.controller.ts`):
    *   **Responsibility**: Handle incoming HTTP requests, validate input (DTOs), and send responses.
    *   **Constraint**: They **never** contain business logic or database queries. They delegate work to Services.
    *   *Example*: `ProjectsController` maps `GET /projects` to `ProjectsService.findAll()`.

2.  **Services** (`*.service.ts`):
    *   **Responsibility**: Encapsulate business logic, rules, and calculations.
    *   **Constraint**: They do not access the database directly; they use Repositories.
    *   *Example*: `ProjectsService` checks if a user is authorized to view a project before calling `ProjectsRepository`.

3.  **Repositories** (`*.repository.ts`):
    *   **Responsibility**: Handle direct interactions with the database (Prisma Client).
    *   **Constraint**: They only perform CRUD operations and data retrieval. No complex business logic here.
    *   *Example*: `ProjectsRepository` executes `prisma.project.findMany()`.

## 🛠️ Setup & Installation

### Prerequisites
*   Node.js (v18+)
*   Docker & Docker Compose

### Running with Docker (Recommended)

The easiest way to run the entire stack (Backend + Database + Frontend) is using the root `docker-compose.yml`:

```bash
# In the root directory of the repository
docker-compose up --build
```

### Local Development

1.  **Install Dependencies**:
    ```bash
    cd backend
    npm install
    ```

2.  **Environment Configuration**:
    Create `.env` using `.env.example`.

3.  **Prisma Setup**:
    ```bash
    npx prisma generate
    npx prisma db push
    npx prisma db seed
    ```

4.  **Start Server**:
    ```bash
    npm run start:dev
    ```

## 📚 API Documentation

Swagger UI is available for interactive API documentation and testing.

*   **URL**: `http://localhost:3000/api/docs`

### Pagination
The `GET /projects` endpoint supports pagination via query parameters:
*   `page`: Page number (default: 1)
*   `limit`: Items per page (default: 10)
*   **Response Format**: `{ data: [...], meta: { total, page, last_page } }`

## 🧪 Testing

The project includes unit tests for Services and Controllers, mocking dependencies to isolate the unit under test.

```bash
# Run unit tests
npm run test
```

## 📝 License

This project is [MIT licensed](LICENSE).
