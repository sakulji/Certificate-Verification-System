# Certificate Verification System

A simple certificate management and verification web app with React frontend and Express/MongoDB backend. Upload certificates in bulk via Excel, search by certificate ID, and download certificate PDFs.

## ✅ Key features

- User registration & JWT authentication
- Admin-only bulk upload from Excel (.xlsx)
- Search certificates by ID
- Generate and download certificate PDF
- Role-based access: `admin` and `user`

## 🔧 Tech stack

- Client: React (create-react-app), Axios
- Server: Node.js, Express, MongoDB (Mongoose)
- File handling: multer, xlsx, pdfkit

## 🗂 Project structure

- `client/` — React single-page app
- `server/` — Express API, controllers, models, uploads

## ⚙️ Prerequisites

- Node.js 18+ and npm
- MongoDB (local or cloud)

## 🚀 Local setup

1. Clone the repo and open the workspace

2. Install dependencies

- Server

  cd server
  npm install

- Client

  cd ../client
  npm install

3. Create server `.env` in `server/` with at least:

  MONGO_URI=<your-mongo-connection-string>
  JWT_SECRET=<a-strong-secret>
  PORT=5000

4. Start the backend and frontend

- Server (development)

  cd server
  npm run dev

- Client

  cd ../client
  npm start

The React app expects the API at `http://localhost:5000` (used directly in the client). Ensure the server `PORT` is `5000` or update client calls.

## 🔌 API — endpoints overview

- POST /api/auth/register — register user
  - body: { name, email, password, role } (use `role: "admin"` to create an admin)

- POST /api/auth/login — login
  - body: { email, password }
  - response: { token }

- GET /api/certificates/:id — search certificate by ID (protected)
  - header: Authorization: Bearer <token>

- POST /api/certificates/upload — bulk upload Excel file (admin only)
  - form-field `file` (multipart/form-data)
  - header: Authorization: Bearer <token>
  - Excel must contain rows matching the certificate model (see example below)

- GET /api/certificates/download/:id — download generated PDF (protected)
  - example download link in client adds token as query: `/download/:id?token=<token>`

## 📄 Excel upload format (first sheet)

Columns (header names are used as object keys):

- certificateId (string, unique)
- studentName (string)
- domain (string)
- startDate (ISO date or parseable string)
- endDate (ISO date or parseable string)

Example row:

| certificateId | studentName    | domain    | startDate   | endDate     |
|---------------|----------------|-----------|-------------|-------------|
| CERT-2026-01  | Jane Developer | Web Dev   | 2025-07-01  | 2025-08-01  |

## 🔒 Authentication & roles

- JWT issued on login (expires in 1 day)
- Protect endpoints by sending Authorization header: `Bearer <token>`
- Create an admin user via `/api/auth/register` with `role: "admin"` to access the Excel upload route

## 🧪 Testing tips

- Use Postman or curl to exercise auth and protected endpoints
- Upload a small `.xlsx` file to verify bulk import
- Verify `certificateId` uniqueness to avoid duplicate insert errors

## ✅ Useful npm scripts

- Server
  - `npm run dev` — start server with nodemon
  - `npm start` — start server (node)

- Client
  - `npm start` — start React dev server
  - `npm run build` — build production bundle

## ✨ Next steps / suggestions

- Add frontend environment variable for API base URL
- Add unit/integration tests and CI workflow
- Add input validation and better error handling on upload

---

If you want, I can: create a `.env.example`, add a CONTRIBUTING section, or generate a simple Postman collection — tell me which one. 📬