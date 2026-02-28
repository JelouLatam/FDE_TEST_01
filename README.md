# Client Portal (FastAPI + React)

A simple full-stack client portal with role-based access.

## 👥 Roles

### Admin
- Create and manage projects
- Assign projects to clients
- View all projects
- View all comments
- Dashboard statistics (projects by status)

### Client
- View assigned projects only
- Open project details
- Post comments

---

## 🛠 Tech Stack

### Backend
- FastAPI
- SQLAlchemy
- JWT Authentication
- PostgreSQL (Docker)
- Runs on **port 8000**
- Swagger/OpenAPI:  
  `http://localhost:8000/api/docs`

### Frontend
- React + TypeScript
- Vite
- Axios
- React Router
- Runs on **port 5173**

### Proxy
Vite proxies `/api/*` to the backend to avoid CORS issues.

---

## 🚀 Quick Start (Docker)

From repository root:

```bash
docker compose up -d --build
docker compose ps
```

### Health Checks

```bash
curl -s http://localhost:8000/health && echo
curl -s http://localhost:5173/health && echo
curl -s http://localhost:5173/api/health && echo
```

Open in browser:

```
http://localhost:5173
```

---

## 🧪 Demo Users (After DB Reset)

If you run:

```bash
docker compose down -v
```

The database is wiped and users must be recreated.

### Create Admin

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin123!","role":"admin"}'
```

### Create Client

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"client1@example.com","password":"Client123!","role":"client"}'
```

---

## 📜 Logs

Backend:

```bash
docker compose logs -f backend
```

Frontend:

```bash
docker compose logs -f frontend
```

---

## 🛑 Stop Containers

```bash
docker compose down
```

---

## ⚠ Reset Database (Deletes All Data)

```bash
docker compose down -v
docker compose up -d --build
```
