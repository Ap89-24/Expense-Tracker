# 🌟 Expense Tracker: Modern Wealth & Budget Companion

Expense Tracker is a premium, full-stack personal finance management web application designed to help users log, track, and analyze their income and expenses. The application boasts a sleek dark-themed UI, fluid animations powered by GSAP, charts powered by Recharts, and smooth momentum scrolling via Lenis.

---

## 📸 Visual Gallery

### Interactive Dashboard
![Dashboard UI Mockup](file:///C:/Users/aman0/.gemini/antigravity-ide/brain/d4d05652-ab8e-4c3c-9e02-1dfae71c294f/dashboard_mockup_1787862061398.png)

### Authentication Flow
![Authentication UI Mockup](file:///C:/Users/aman0/.gemini/antigravity-ide/brain/d4d05652-ab8e-4c3c-9e02-1dfae71c294f/login_page_mockup_1787862078967.png)

---

## 📐 System Architecture

Below is a visual overview of how the frontend, backend, database, and system assets interact:

```mermaid
graph TD
    User([User]) <--> |Interacts| ReactApp[React Frontend]
    
    subgraph Frontend [Frontend - React 19 + Vite]
        ReactApp --> Lenis[Lenis Smooth Scroll]
        ReactApp --> GSAP[GSAP Animation Engine]
        ReactApp --> Recharts[Recharts Interactive Visuals]
        ReactApp --> AxiosClient[Axios API Client]
    end

    subgraph Backend [Backend - Node.js + Express]
        AxiosClient <--> |JWT Authenticated REST API| ExpressServer[Express Server]
        ExpressServer --> AuthMid[JWT & Bcrypt Middleware]
        ExpressServer --> Multer[Multer Image Uploads]
        ExpressServer --> ExcelJS[XLSX Excel Generator]
    end

    subgraph Database [Database & Filesystem]
        ExpressServer <--> |Mongoose ODM| MongoDB[(MongoDB Atlas / Local)]
        ExpressServer --> |Uploads Directory| LocalStorage[Local Image Store]
    end

    classDef primary fill:#ff6b35,stroke:#fff,stroke-width:2px,color:#0b090a;
    classDef secondary fill:#ffb703,stroke:#fff,stroke-width:2px,color:#0b090a;
    classDef dark fill:#0d1527,stroke:#fff,stroke-width:2px,color:#fff;
    class ReactApp,ExpressServer primary;
    class GSAP,Recharts,Lenis secondary;
    class MongoDB,LocalStorage dark;
```

---

## ✨ Features

- **🔒 Advanced Authentication & Profiles**:
  - Secure signup and login using JWT and password hashing (Bcrypt).
  - Profile avatar selection with instant image uploads via Multer.
  - Interactive onboarding staggering animations.
- **📊 Real-time Dashboard Widgets**:
  - Net Balance, Total Income, and Total Expense cards.
  - Expense categories breakdown (Charts using Recharts).
  - Staggered, visual layout items for easy dashboard scanning.
- **💸 Detailed Transaction Tracking (Income & Expenses)**:
  - Separate trackers for income sources and expense categories.
  - Custom category selector with responsive emoji pickers.
  - Fully reactive CRUD: Add, Delete, and Filter entries.
- **📥 Premium Excel Reports**:
  - Download fully formatted `.xlsx` sheets of income and expenses for offline analysis.
- **🎨 Premium Visual Experience**:
  - **Double-Layer Curtain Sweep Transition**: Sweeps a dark slate and accent gradient panel across the viewport during page routing to mask load latency.
  - **Cascading Entrance Staggers**: Custom wrapper stagger animation for dashboard elements, charts, and input fields.
  - **Stateful GSAP Modals**: Smooth scale and backdrop fade entry/exit transitions for popups.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, GSAP (GreenSock), Lenis Smooth Scroll, Recharts, React Router Dom, React Hot Toast |
| **Backend** | Node.js, Express, JWT, BcryptJS, Multer, XLSX / ExcelJS |
| **Database** | MongoDB (Mongoose ODM) |
| **DevOps** | Docker, Docker Compose, Nginx |

---

## 📂 Project Structure

```text
Expense-Tracker/
├── backend/                  # Express REST API Server
│   ├── config/               # Database and server configurations
│   ├── controllers/          # API endpoint logic (auth, income, expense)
│   ├── middlewares/          # JWT auth & error handlers
│   ├── models/               # Mongoose DB Schemas (User, Income, Expense)
│   ├── routes/               # Express Route mappings
│   ├── uploads/              # Local store for profile images
│   ├── server.js             # API entrypoint
│   └── Dockerfile            # Container build for backend
├── frontend/                 # React SPA Client
│   ├── src/
│   │   ├── assets/           # Global styles and static media
│   │   ├── components/       # Visual widgets, charts, and layout elements
│   │   ├── context/          # React User Context provider
│   │   ├── Dashboard/        # Dashboard layout pages (Home, Income, Expense)
│   │   ├── hooks/            # Custom Hooks (e.g. Auth checks)
│   │   ├── pages/            # Auth pages (Login, SignUp)
│   │   ├── utils/            # Helper utilities and API connection configs
│   │   └── App.jsx           # App core, router, and curtain transitions
│   ├── Dockerfile            # Container build for frontend
│   └── nginx.conf            # Nginx config for static asset serving
└── docker-compose.yml        # Orchestration script for services
```

---

## 🚀 Setup & Installation Guide

### Option 1: Running Locally (Recommended for Development)

#### Prerequisites:
- **Node.js** (v18+)
- **MongoDB** (running locally or a MongoDB Atlas Connection URI)

#### 1. Setup Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file:
   ```env
   PORT=8000
   MONGO_URI=your_mongodb_connection_uri
   JWT_SECRET=your_jwt_strong_secret
   ```
4. Run the API server:
   ```bash
   # Production mode
   npm start
   # Development mode (with nodemon reload)
   npm run dev
   ```

#### 2. Setup Frontend
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite hot-reloading development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

---

### Option 2: Running with Docker Compose (Production Ready)

If you have **Docker** and **Docker Compose** installed, you can spin up the entire stack with a single command:

1. In the root directory of the project, edit `./backend/.env` to point to your MongoDB URI (make sure your URI is reachable from inside a docker container or uses an Atlas Cluster).
2. Start the services:
   ```bash
   docker-compose up --build
   ```
3. Once running:
   - Access the **Frontend** at `http://localhost:8080`
   - The **Backend REST API** is listening at `http://localhost:8000`

---

## 🔌 API Endpoints Summary

All routes are prefixed by your host URL (e.g., `http://localhost:8000`).

### Authentication Routes
- `POST /api/auth/register` - Create user profile (supports form-data upload for avatar image under field `image`)
- `POST /api/auth/login` - Authenticate user credentials and return JWT token
- `GET /api/auth/get-user` - Fetch authenticated user details (Protected)

### Income Routes (Protected)
- `POST /api/income/add-income` - Log a new income source
- `GET /api/income/get-all-income` - Retrieve all logged incomes
- `DELETE /api/income/delete-income/:id` - Delete an income entry by ID
- `GET /api/income/download-excel` - Export income details spreadsheet

### Expense Routes (Protected)
- `POST /api/expense/add-expense` - Log a new expense
- `GET /api/expense/get-all-expense` - Retrieve all logged expenses
- `DELETE /api/expense/delete-expense/:id` - Delete an expense entry by ID
- `GET /api/expense/download-excel` - Export expense details spreadsheet

### Dashboard Overview
- `GET /api/dashboard/get-data` - Retrieve aggregated balance, income, expense totals, charts, and logs for the active user (Protected)
