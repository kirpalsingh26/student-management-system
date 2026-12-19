# EduManage — Student Management System

A production-quality full-stack Student Management System with secure authentication, real-time dashboard analytics, and a modern SaaS-style interface.

## Overview

EduManage lets authorized users register, log in, and manage student records end-to-end — including search, filters, sorting, pagination, profiles, and dashboard statistics powered by MongoDB aggregations.

## Features

- Secure JWT authentication (register, login, logout, protected routes)
- Student CRUD with search, filters, sorting, and pagination
- Dashboard with live stats, enrollment charts, department & status charts
- User profile management and password change
- Light / dark theme with localStorage persistence
- Responsive layouts (desktop sidebar, mobile drawer + card list)
- Loading skeletons, empty states, confirmation dialogs, toast feedback
- Form validation with Zod + React Hook Form
- Rate limiting, Helmet, CORS, and password hashing

## Technology Stack

### Frontend
- React (Vite)
- React Router DOM
- Tailwind CSS
- Framer Motion
- Axios
- TanStack Query
- React Hook Form + Zod
- Recharts
- Sonner
- Lucide React

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- Helmet, CORS, Morgan
- express-rate-limit
- Zod validation

## Folder Structure

```
├── client/                 # React frontend
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── layouts/
│       ├── pages/
│       ├── routes/
│       ├── schemas/
│       ├── services/
│       └── utils/
├── server/                 # Express API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   ├── utils/
│   └── validators/
├── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas URI)

### Install dependencies

```bash
npm run install:all
```

Or install separately:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

## Environment Variables

### Backend — `server/.env`

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/student_management
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Copy from `server/.env.example`.

### Frontend — `client/.env`

```env
VITE_API_URL=http://localhost:5001/api
```

Copy from `client/.env.example`.

> **Note:** macOS often uses port `5000` for AirPlay Receiver, so the API defaults to `5001`.

## MongoDB Setup

1. Start MongoDB locally, **or** set `MONGO_URI` to your Atlas connection string.
2. Seed sample data (optional):

```bash
npm run seed
```

Demo accounts created by seed:

| Email | Password |
|-------|----------|
| `demo@sms.dev` | `password123` |
| `admin@sms.dev` | `password123` |

## Running Locally

### Run both apps

```bash
npm run dev
```

### Run separately

```bash
# Backend — http://localhost:5001
npm run server

# Frontend — http://localhost:5173
npm run client
```

### Production build

```bash
npm run build
npm start --prefix server
```

## API Documentation

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current user |

### Students
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | List (search, filter, sort, paginate) |
| GET | `/api/students/:id` | Get student |
| POST | `/api/students` | Create student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

Query params for list: `search`, `department`, `course`, `year`, `semester`, `gender`, `status`, `sort`, `page`, `limit`

### Profile
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get profile |
| PUT | `/api/users/profile` | Update profile |
| PUT | `/api/users/change-password` | Change password |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | Aggregated statistics |

### Response format

Success:
```json
{ "success": true, "message": "...", "data": {} }
```

Error:
```json
{ "success": false, "message": "...", "errors": [] }
```

## Screenshots

> Add screenshots of Dashboard, Students, Student Profile, and Dark Mode here.

## Future Improvements

- Password reset via email
- Role-based access control UI for admin tools
- Bulk import/export (CSV)
- Image upload to cloud storage
- Audit logs for student changes
- Advanced analytics and reports

## License

MIT
