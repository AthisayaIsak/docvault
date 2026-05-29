# DocVault

A full-stack file upload + real-time notification system.

- **Frontend**: React + Vite + React Router
- **Backend**: Node.js + Express
- **Database**: SQLite (`better-sqlite3`) — zero setup
- **Storage**: Local disk (`backend/uploads/`)
- **Real-time**: Server-Sent Events (SSE)

---

## Features

| # | Feature | Details |
|---|---------|---------|
| 01 | **File Upload — Individual & Bulk** | Drag-and-drop or browse. Per-file progress bars with filename, size, type, and live status (pending → uploading → complete/failed). Files appear in Documents tab after upload. |
| 02 | **Smart Bulk Notifications** | ≤3 files → inline progress only. >3 files → instant toast banner + background processing. SSE pushes a real completion notification when the server finishes. |
| 03 | **Notification Center** | All notifications persisted in SQLite. Bell icon with unread badge. Dropdown preview + dedicated page. Mark individual or all as read. Persists across page refreshes. |

---

## Local Setup

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/docvault.git
cd docvault
```

### 2. Install all dependencies

```bash
npm run install:all
```

This installs root, backend, and frontend packages in one command.

### 3. Environment variables

No `.env` file is required for local development — defaults work out of the box.

To override the backend port, create `backend/.env`:

```env
PORT=4000
```

### 4. Run in development

```bash
npm run dev
```

Starts both servers concurrently:
- Backend API: http://localhost:4000
- Frontend: http://localhost:5173

Open **http://localhost:5173** in your browser.

---

## Project Structure

```
docvault/
├── package.json                          # Root scripts + concurrently
├── backend/
│   ├── server.js                         # Express entry point
│   ├── package.json
│   ├── db/
│   │   └── database.js                   # SQLite tables + prepared statements
│   ├── middleware/
│   │   └── sse.js                        # SSE client manager + broadcast()
│   ├── routes/
│   │   ├── upload.js                     # POST /api/upload (multer, bulk logic)
│   │   ├── documents.js                  # GET/DELETE /api/documents
│   │   └── notifications.js             # GET/PATCH/DELETE + SSE stream
│   └── uploads/                          # Uploaded files (gitignored)
└── frontend/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── App.jsx                        # Router + shared notification state
        ├── index.css                      # Global styles + CSS variables
        ├── components/
        │   ├── Header.jsx
        │   ├── DropZone.jsx
        │   ├── FileQueue.jsx
        │   ├── NotificationDropdown.jsx
        │   └── Toast.jsx
        ├── pages/
        │   ├── UploadPage.jsx
        │   ├── DocumentsPage.jsx
        │   └── NotificationsPage.jsx
        ├── hooks/
        │   ├── useUpload.js               # Upload queue state + API calls
        │   └── useNotifications.js        # SSE listener + notification state
        └── utils/
            ├── api.js                     # Axios wrappers
            └── format.js                  # formatBytes, formatDate, timeAgo
```

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/upload` | Upload files (`multipart/form-data`, field: `files`) |
| `GET` | `/api/documents` | List all documents |
| `GET` | `/api/documents/:id/download` | Download a file |
| `DELETE` | `/api/documents/:id` | Delete a document |
| `GET` | `/api/notifications` | List all notifications |
| `GET` | `/api/notifications/unread-count` | `{ count: N }` |
| `GET` | `/api/notifications/stream` | SSE stream for real-time events |
| `PATCH` | `/api/notifications/:id/read` | Mark one notification as read |
| `PATCH` | `/api/notifications/mark-all-read` | Mark all as read |
| `DELETE` | `/api/notifications/:id` | Delete a notification |

---

## Deployment

### Option A — Railway (recommended, free tier)

Railway can host both backend and frontend from the same repo.

1. Go to https://railway.app and sign in with GitHub
2. Click **New Project → Deploy from GitHub repo** → select `docvault`
3. Add two services:

**Backend service**
- Root directory: `backend`
- Build command: `npm install`
- Start command: `node server.js`
- Add environment variable: `PORT=4000`

**Frontend service**
- Root directory: `frontend`
- Build command: `npm install && npm run build`
- Start command: `npx serve dist -l 3000`
- Add environment variable: `VITE_API_URL=https://your-backend.railway.app`

> After adding `VITE_API_URL`, update `frontend/src/utils/api.js` line 3:
> ```js
> const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' });
> ```

4. Railway gives you a public URL like `https://docvault-backend.railway.app`

---

### Option B — Render (free tier)

**Backend**
1. Go to https://render.com → New → Web Service
2. Connect your GitHub repo, set root to `backend`
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add env var: `PORT=10000` (Render uses 10000 by default)

**Frontend**
1. New → Static Site
2. Root: `frontend`
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`

---

### Option C — VPS / Self-hosted

```bash
# On your server
git clone https://github.com/YOUR_USERNAME/docvault.git
cd docvault
npm run install:all
cd frontend && npm run build && cd ..

# Run backend (use pm2 for production)
npm install -g pm2
cd backend
pm2 start server.js --name docvault-api

# Serve frontend dist with nginx or:
npx serve frontend/dist -l 80
```

---

## Running Tests

```bash
# Backend — API smoke test (curl)
curl http://localhost:4000/api/health
# Expected: {"status":"ok"}

curl http://localhost:4000/api/documents
# Expected: []

curl http://localhost:4000/api/notifications
# Expected: []
```

---

## Live URL

> _Add your deployed URL here once deployed._

