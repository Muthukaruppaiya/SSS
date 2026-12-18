# Shanthi Social Services

React website plus a Node.js / MySQL admin module. Admins replace every public image used on the site.

## Run the website

```bash
cd react-app
npm install
npm run dev
```

Open http://localhost:5173/shanthi_social_service/

## Run the admin backend

1. Start MySQL (Docker):

```bash
docker compose up -d mysql
```

Or create a MySQL database named `shanthi_admin` and match the values in `backend/.env`.

2. Start the API:

```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

API: http://localhost:4000

3. Sign in to the admin module:

http://localhost:5173/shanthi_social_service/#/admin/login

- Username: `admin`
- Password: `Admin@123`

Replace any website image from the admin grid. The public site keeps the original file until an admin upload is saved.

See [`backend/README.md`](backend/README.md) for API details.

## Folders

| Folder | Purpose |
|--------|---------|
| `react-app/` | Public website + admin UI |
| `backend/` | Node.js admin API (MySQL) |
| `_legacy/` | Original static HTML / CSS / JS (reference only) |
| `images/` | Original images (also copied into `react-app/public/images`) |
