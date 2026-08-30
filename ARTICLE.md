# Building a Cloud-Native, AI-Powered Wealth & Budget Companion

In today's fast-paced digital economy, managing personal finance remains a major challenge for many. Traditional budgeting tools are either too generic, visually clunky, or lack actionable intelligence. 

To bridge this gap, I built **Expense Tracker**—a premium, full-stack personal finance application. It combines high-end user experiences, Generative AI diagnostics, and a production-ready, cloud-native DevOps infrastructure.

---

## 📸 Core User Interface

The application boasts a modern, responsive, dark-themed UI that elevates user engagement and simplifies financial tracking.

### Interactive Financial Dashboard
The central hub presents aggregated stats, transaction history logs, and interactive category breakdowns.
![Interactive Dashboard](images/dashboard_mockup.png)

### Secure Authentication & Onboarding
Users are welcomed by a clean, secure portal featuring password hashing, token-based verification, and instant profile picture uploads.
![Authentication Portal](images/login_page_mockup.png)

---

## 📐 System Architecture Overview

The system is designed as a decoupled client-server architecture, communicating via a RESTful API and backed by a MongoDB database.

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

## ✨ Key Features & User Experience

### 1. High-Fidelity UI & Micro-Animations
* **Smooth Transitions:** Route changes trigger double-layer curtain sweeps via **GSAP** to mask load latencies.
* **Momentum Scroll:** **Lenis** provides physical-mode scrolling, improving the overall page navigation feel.
* **Data Visualization:** Interactive category distributions and balance overviews are rendered using responsive **Recharts** charts.

### 2. Generative AI Financial Companion
The platform integrates the **Google Gemini API** (`gemini-3.6-flash`) directly into the dashboard.
* **Smart Analysis:** The backend compiles monthly income, expenses, and savings rates.
* **Custom Insights:** Gemini generates personalized budget tips based on category spending variance.
* **Deterministic Fallback:** A local rules engine executes heuristic checks to serve tips if API limits are reached.

### 3. Reporting & Enterprise Utilities
* **Excel Reports:** Users can download formatted `.xlsx` spreadsheets generated on-the-fly using `ExcelJS`.
* **Profile Management:** Dynamic image upload utilizing **Multer** middleware lets users update avatars instantly.

---

## 🛠️ The Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, GSAP, Lenis, Recharts, React Router Dom |
| **Backend** | Node.js, Express, JWT, BcryptJS, Multer, ExcelJS |
| **Database** | MongoDB, Mongoose ODM |
| **DevOps & Cloud** | Docker, Kubernetes (K3s), GitHub Actions, AWS EC2, Traefik Ingress, Nginx |

---

## 🚀 Cloud-Native DevOps & Infrastructure

The application was built with a DevOps-first mindset to handle real-world traffic patterns, ensuring scalability, automated delivery, and high availability.

### 📦 Containerization with Docker
The project is containerized using multi-stage Docker builds. The frontend uses an Nginx base image to serve optimized static assets, minimizing image sizes, while the backend uses a node-alpine layer.

### ☸️ Kubernetes (K3s) Orchestration
The app is deployed to a lightweight K3s cluster hosted on an **AWS EC2** instance:
* **Horizontal Pod Autoscaling (HPA):** Pods automatically scale (from 2 to 5 replicas) based on target utilization metrics of **70% CPU** and **80% Memory**.
* **Traefik Ingress Controller:** Routes `/api` traffic to the backend and `/` to the Nginx-served frontend on a unified port.
* **Resource Limits:** Configured to guarantee system stability and prevent resource contention.

### 🤖 CI/CD Automation with GitHub Actions
Whenever code is pushed to the `main` branch, an automated workflow executes:
1. Installs dependencies and runs syntax/linting checks.
2. Compiles production assets and builds Docker container images.
3. Publishes images to the **GitHub Container Registry (GHCR)**.
4. Connects to the AWS EC2 instance over SSH, applies the Kubernetes manifests, and checks deployment readiness via `kubectl rollout status`.

---

## 💡 Lessons Learned
Building this platform highlighted the importance of clean API design and declarative deployments. Seamlessly integrating high-end UI animations with complex container setups helped me appreciate the challenges of managing full-stack applications in production environments.
