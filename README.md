# TaskFlow

A full-stack Kanban-style task manager built with the MERN stack. Users
register, create boards, and organize tasks across **To Do / In Progress /
Done** columns with drag-and-drop, search, and priority filtering.

![status](https://img.shields.io/badge/status-active-brightgreen)
![stack](https://img.shields.io/badge/stack-MERN-blue)

## Features

- JWT authentication (register / login) with hashed passwords (bcrypt)
- Create and delete boards, each scoped to the logged-in user
- Full task CRUD: title, description, priority, due date
- Drag-and-drop status changes between columns (native HTML5 DnD, no
  extra dependency)
- Search tasks by title and filter by priority
- Responsive layout, custom design system (no UI framework)

## Tech stack

| Layer     | Technology                                  |
|-----------|----------------------------------------------|
| Frontend  | React 18, Vite, React Router, Axios          |
| Backend   | Node.js, Express                             |
| Database  | MongoDB with Mongoose                        |
| Auth      | JSON Web Tokens, bcrypt                      |

## Project structure

```
taskflow/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── models/                # User, Board, Task schemas
│   ├── middleware/auth.js     # JWT verification middleware
│   ├── routes/                 # auth, board, task routes
│   └── server.js
└── frontend/
    └── src/
        ├── context/AuthContext.jsx
        ├── components/         # Navbar, Column, TaskCard, TaskModal
        ├── pages/               # Login, Register, Dashboard, Board
        └── api.js               # Axios instance with auth interceptor
```

## Getting started

### Prerequisites
- Node.js 18+
- A MongoDB instance (local, or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm run dev
```

The API runs on `http://localhost:5000` by default.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # only needed if your API isn't on localhost:5000
npm run dev
```

The app runs on `http://localhost:5173`.

## API overview

| Method | Endpoint                    | Description                     |
|--------|------------------------------|----------------------------------|
| POST   | `/api/auth/register`         | Create an account                |
| POST   | `/api/auth/login`            | Log in, returns a JWT            |
| GET    | `/api/boards`                 | List the current user's boards   |
| POST   | `/api/boards`                 | Create a board                   |
| DELETE | `/api/boards/:id`             | Delete a board and its tasks     |
| GET    | `/api/tasks/board/:boardId`  | List tasks (supports `?search=` and `?priority=`) |
| POST   | `/api/tasks`                   | Create a task                    |
| PATCH  | `/api/tasks/:id`               | Update a task (used for edits and drag-and-drop) |
| DELETE | `/api/tasks/:id`               | Delete a task                    |

All `/boards` and `/tasks` routes require an `Authorization: Bearer <token>` header.

## Possible next steps

- Deploy backend (Render/Railway) and frontend (Vercel/Netlify) for a live demo link
- Add board sharing/collaborators
- Add automated tests (Jest + Supertest for the API, React Testing Library for the UI)

## License

MIT
