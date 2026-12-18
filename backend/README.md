# Shanthi Admin API

Node.js + MySQL backend for the website admin module. Admins replace any public image used on the site.

## Setup

1. Start MySQL:

```bash
docker compose up -d mysql
```

Or use local WAMP/XAMPP MySQL. Create database `shanthi_admin`, then set `backend/.env`:

```
DB_USER=root
DB_PASSWORD=
```

2. Configure environment:

```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

API: `http://localhost:4000`

Default admin login:

- Username: `admin`
- Password: `Admin@123`

Change these in `.env` before going live.

## Endpoints

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| POST | `/api/auth/login` | No | Sign in, returns JWT |
| GET | `/api/auth/me` | Yes | Current admin |
| GET | `/api/images` | No | Image slot map for the website |
| POST | `/api/images/:key` | Yes | Upload/replace an image (`multipart` field `image`) |
| DELETE | `/api/images/:key` | Yes | Restore the default image |
