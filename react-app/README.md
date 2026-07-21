# Shanthi Social Services — React App

Full React (Vite) conversion of the Shanthi Social Services website.

## Quick start

```bash
cd react-app
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |

## Project structure

```
react-app/
├── public/
│   ├── images/          # All site images
│   └── download/        # Profile PDF (if present)
├── src/
│   ├── components/
│   │   ├── layout/      # Header, Footer, Layout
│   │   ├── home/        # Banner, Stats, Calculator
│   │   └── shared/      # Toast, BloodChecker, HtmlContent
│   ├── pages/           # Route pages (Home + About/Contact/Career + 12 services)
│   ├── data/            # Shared service metadata
│   ├── styles/          # Migrated site CSS
│   ├── App.jsx          # React Router routes
│   └── main.jsx
├── scripts/
│   └── generate-pages.mjs   # Regenerates service pages from _legacy HTML
└── package.json
```

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/about` | About us |
| `/contact` | Contact |
| `/career` | Career |
| `/services/pharmacy` | Pharmacy |
| `/services/canteen` | Canteen |
| `/services/opticare` | Opticare |
| `/services/dialysis` | Dialysis |
| `/services/radiology` | Radiology |
| `/services/blood-bank` | Blood Bank |
| `/services/medical-centre` | Medical Centre |
| `/services/diagnostic-centre` | Diagnostic Centre |
| `/services/crematorium` | Crematorium |
| `/services/petrol-bunk` | Petrol Bunk |
| `/services/project-division` | Project Division |
| `/services/cdp-school` | CDP School |

## Notes

- Homepage (banner, calculator, blood checker, forms) is built as React components.
- About, Contact, Career, and service pages keep official content migrated from the legacy HTML (SPA routing + form handling via `HtmlContent`).
- Original static HTML lives in `../_legacy/` for reference.
- Banner slider auto-advances every **2 seconds**.
