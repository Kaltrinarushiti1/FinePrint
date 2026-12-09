# FinePrint AI — Legal Risk Auditor SaaS

**FinePrint AI** is a full-stack B2B/SaaS legal auditing platform designed to analyze contracts (`PDF` and `DOCX`) in real time. Powered by a multi-agent AI architecture via the Groq API, the platform scans legal agreements simultaneously across three risk dimensions, visualizes risk exposure, and highlights dangerous clauses directly inside the document text.

---

## Key Features

* **Multi-Agent Parallel Risk Analysis:** Uses three specialized AI agents running concurrently via **Groq SDK (`openai/gpt-oss-20b`)** to audit contracts without blocking:
  * **Commercial Risk Agent:** Identifies uncapped liability, financial exposure, and unfavorable indemnification terms.
  * **Compliance Risk Agent:** Detects regulatory violations and data privacy gaps (such as GDPR non-compliance).
  * **Adversarial Risk (Loopholes) Agent:** Uncovers hidden traps, ambiguous wording, and non-negotiable unilateral clauses.
* **Live Red-Text Legal Inspector (*Inspektori i Kuq Ligjor*):** Clicking any flagged risk card automatically locates and highlights the exact offending sentence in red directly inside the rendered contract viewer.
* **Interactive Risk Radar Visualization:** Built with **Recharts** to display a multi-axis radar chart breaking down Commercial, Compliance, and Adversarial risk percentages on the user dashboard.
* **Role-Based Access Control & Admin Dashboard:** Includes a protected Admin view (`/api/admin/users`) allowing administrators to monitor registered users, inspect signup dates, track document usage (`totalFilesUploaded`), and manage or delete accounts.
* **Enterprise-Grade Security & Validation:** Strict input and password policy enforcement using **Zod**, password hashing with **bcryptjs**, stateless authentication via **JWT**, and automated per-user audit usage tracking.

---

## Tech Stack

### Frontend
* **Framework:** React 19 + Vite
* **Styling:** Tailwind CSS v4 + PostCSS
* **Data Visualization:** Recharts
* **Linting:** Oxlint

### Backend
* **Runtime & Server:** Node.js + Express 5
* **Database:** MongoDB Atlas + Mongoose
* **AI Inference:** Groq SDK (`openai/gpt-oss-20b`)
* **Document Parsing:** `multer`, `pdf-parse`, `pdf2json` (PDF) & `mammoth` (DOCX)
* **Security & Validation:** `zod`, `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv`

---

## Project Structure

```text
FinePrint/
└── LegalAuditApp/
    ├── backend/
    │   ├── middleware/       # JWT authentication & admin role guards
    │   ├── models/           # Mongoose schemas (User, Audit tracking)
    │   ├── routes/           # Modular API endpoints (authRoutes, auditRoutes, admin)
    │   ├── utils/            # Document text extractors & AI prompt helpers
    │   ├── .env              # Environment variables (excluded from Git)
    │   ├── package.json
    │   └── server.js         # Express entry point
    ├── frontend/
    │   ├── public/
    │   ├── src/              # React components, pages, charts, & Red-Text Inspector
    │   ├── index.html
    │   ├── package.json
    │   ├── tailwind.config.js
    │   └── vite.config.js
    ├── .gitignore
    └── README.md
```

---

## Getting Started

### Prerequisites
* **Node.js** (v18+ recommended)
* **MongoDB Atlas** account & connection string
* **Groq API Key**

### 1. Clone the Repository
```bash
git clone https://github.com
cd fineprint-ai/LegalAuditApp
```

### 2. Backend Setup
Navigate to the `backend` directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file inside `LegalAuditApp/backend/` and add the following variables:
```env
GROQ_API_KEY=your_groq_api_key_here
JWT_SECRET=your_super_secret_jwt_key_here
MONGO_URI=your_mongodb_atlas_connection_string_here
```

Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

### 3. Frontend Setup
Open a new terminal, navigate to the `frontend` directory, and install dependencies:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```

The application will be available locally at `http://localhost:5173`.

---

## Security Highlights

* **Strict Password Policy:** Powered by Zod validation requiring a minimum of 8 characters, at least one uppercase letter, one lowercase letter, one number, and one special character.
* **Protected Admin Endpoints:** Administrative routes verify both a valid JWT token and `admin` role privileges before returning user metrics or permitting account deletion.
* **Environment Isolation:** All API keys, database URIs, and signing secrets are managed via environment variables.

---

## License

This project is licensed under the **ISC License**.
