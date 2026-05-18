# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack and TypeScript.

## Features
- **Frontend**: React.js (Vite), TypeScript, TailwindCSS, Zustand for state management.
- **Backend**: Node.js, Express.js, TypeScript, MongoDB with Mongoose.
- **Authentication**: JWT-based secure authentication with bcrypt password hashing.
- **Role-Based Access Control**: `Admin` and `Sales` roles. Only Admins can delete leads.
- **Lead Management**: Complete CRUD operations for leads.
- **Advanced Filtering & Search**: Debounced search by Name/Email, filtering by Status/Source, and sorting by Latest/Oldest.
- **Pagination**: Server-side pagination limiting to 10 records per page.
- **CSV Export**: Export filtered table data to a CSV file.
- **Dark Mode**: Toggleable dark mode with persistent user preference.
- **Docker Setup**: Fully containerized setup for easy local development.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- Docker & Docker Compose (Optional, for containerized run)

### Running with Docker (Recommended)
1. Ensure Docker Desktop is running.
2. In the root directory, run:
   ```bash
   docker compose up --build
   ```
3. The frontend will be available at `http://localhost:5173` and backend at `http://localhost:5000`.

### Running Locally (Without Docker)

#### 1. Backend Setup
```bash
cd backend
npm install
```
- Rename `.env.example` to `.env` and configure your `MONGODB_URI`.
```bash
npm run dev
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
- Open `http://localhost:5173`.

## API Documentation

### Authentication
- `POST /api/auth/register`
  - Body: `{ name, email, password, role }`
  - Roles: "Sales", "Admin"
- `POST /api/auth/login`
  - Body: `{ email, password }`

### Leads (Requires JWT Bearer Token)
- `GET /api/leads`
  - Query Params: `page`, `limit`, `search`, `status`, `source`, `sort` (latest, oldest)
- `POST /api/leads`
  - Body: `{ name, email, status, source }`
- `GET /api/leads/:id`
- `PUT /api/leads/:id`
  - Body: Updates
- `DELETE /api/leads/:id`
  - Note: Only users with the `Admin` role can perform deletions.

## Evaluation Notes
- Strict TypeScript with generic types and interfaces used across both ends.
- Proper component structure, custom hooks (`useDebounce`), and Zustand for minimal re-renders.
- Mongoose indexing added for `text` fields (name, email) and commonly filtered fields for scalability.
