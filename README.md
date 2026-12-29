# Marchel Store

Marchel Store is a modern full-stack marketplace web application built with React, Express.js, PostgreSQL, and Prisma ORM. It features a clean monorepo structure separating the frontend client and backend API, with cross-site authentication and role-based access control for both customers and administrators.

🔗 **Live Demo:** [marchel-store.pages.dev](https://marchel-store.pages.dev)

## Tech Stack

### Frontend
- React & Vite
- React Router
- Axios
- Tailwind CSS

### Backend & Database
- Node.js & Express.js
- PostgreSQL (hosted on Supabase)
- Prisma ORM
- JWT Authentication (versioned token revocation, `SameSite=None; Secure` cookies, and `Bearer` token fallback via `sessionStorage`)
- bcrypt for password hashing

### Deployment & CI/CD
- **Frontend:** Cloudflare Pages
- **Backend API:** Azure App Service
- **CI/CD:** GitHub Actions

## Features
- **Product Catalog:** Browse products with category filtering, price range slider, search, and sorting.
- **Product Detail:** View detailed product descriptions, pricing, stock availability, and ratings.
- **Shopping Cart & Checkout:** Manage cart items and place orders seamlessly.
- **Order History:** Track past orders and statuses.
- **User Authentication & Profile:** Register, login, logout with token revocation, and manage user profile data.
- **Admin Dashboard:** Dedicated admin panel for managing products, categories, orders, and bank accounts.
- **Responsive Design:** Dark-themed editorial UI optimized across desktop and mobile devices.

## Project Structure

The repository uses a pragmatic monorepo layout separating the `frontend/` and `backend/` applications:

```text
Marchel-Store/
├── .github/workflows/       # CI/CD pipelines for Azure App Service deployment
├── backend/
│   ├── prisma/              # Prisma schema and migrations
│   ├── src/
│   │   ├── constants/       # Shared domain constants
│   │   ├── controllers/     # HTTP request parsing, cookies, status codes & JSON responses
│   │   ├── middleware/      # Authentication & authorization middleware
│   │   ├── repositories/    # Database access layer (Prisma queries)
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # Business logic & token management
│   │   └── app.js           # Composition root (Express setup & dependency wiring)
│   ├── test/                # Unit & route tests (auth, token revocation, etc.)
│   └── package.json
├── frontend/
│   ├── public/              # Static assets
│   ├── src/                 # React components, pages, hooks, and services
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitattributes
├── .gitignore
└── README.md
```

## Architecture & SOLID Design Principles

### Deployment Flow

```text
Cloudflare Pages (React + Vite)
        │
        │  HTTPS (CORS + Credentials / Bearer Token)
        ▼
Azure App Service (Express.js API)
        │
        │  Prisma ORM
        ▼
Supabase (PostgreSQL)
```

### Layered SOLID Structure (Authentication Module)

To keep the codebase maintainable, easier to debug, and testable without hitting the live database, the authentication module has been refactored into a pragmatic layered architecture guided by SOLID principles:

```text
backend/src/
├── app.js                          # Composition root (Dependency Injection wiring)
├── constants/
│   └── auth.js                     # Auth-related constants
├── routes/
│   └── authRoutes.js               # Endpoint mapping & middleware only
├── middleware/
│   └── authMiddleware.js           # Token verification & access control middleware
├── controllers/
│   └── authController.js           # Input parsing, cookies, status codes & JSON responses
├── services/
│   ├── authService.js              # Core authentication business logic
│   └── tokenService.js             # JWT signing & verification logic
└── repositories/
    └── userRepository.js           # Prisma user data access layer
```

### Request Flow

```text
Route → Middleware → Controller → Service → Repository → Prisma (PostgreSQL)
```

### Principles Applied
- **Single Responsibility Principle (SRP):** Routing (`routes/`), request/response handling (`controllers/`), business rules (`services/`), token management (`tokenService.js`), and database queries (`repositories/`) are isolated into focused modules instead of being combined inside route files.
- **Dependency Inversion Principle (DIP):** Core modules receive their dependencies (`userRepository`, `tokenService`, `authService`, and password hasher) via factory functions and are wired together in `backend/src/app.js`. This decouples business logic from concrete implementations and enables isolated unit testing in `backend/test/authRoutes.test.js`.

> **Note:** This SOLID layered refactor is being rolled out incrementally. It is currently applied to the authentication module, while other backend modules (such as orders and admin resources) and frontend modularization are planned to follow the same pattern.

## Getting Started (Local Development)

### Prerequisites
- Node.js (v18+ recommended)
- npm
- PostgreSQL database (local or Supabase)

### 1. Clone the repository
```bash
git clone https://github.com/Haiaklfth/Marchel-Store.git
cd Marchel-Store
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` with your environment variables:

```env
DATABASE_URL="your_postgresql_connection_string"
DIRECT_URL="your_direct_postgresql_connection_string"
JWT_SECRET="your_strong_jwt_secret"
FRONTEND_URL="http://localhost:5173"
PORT=5000
```

Run Prisma client generation and start the backend server:

```bash
npx prisma generate
npm run dev
```

### 3. Setup Frontend
Open a new terminal, then run:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` (if needed) pointing to your local backend:

```env
VITE_API_URL="http://localhost:5000/api"
```

Start the Vite development server:

```bash
npm run dev
```

## Running Tests & Checks

### Backend tests
```bash
cd backend
npm test
```

### Frontend lint & production build
```bash
cd frontend
npm run lint
npm run build
```

## License

This project is built as a portfolio full-stack web application by Haikal Fatih Hermanu.
