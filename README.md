# SEO Master Pro

**University Final Year Project by Obaid Mughal**

SEO Master Pro automates the SEO game, starting with LinkedIn profile
optimisation and post generation. It is a complete full-stack application:
a React + TypeScript frontend and a Django REST backend with background
workers, payments, and an admin panel.

- Author: **Obaid Mughal**
- GitHub: [obaidmughal14](https://github.com/obaidmughal14)
- LinkedIn: [linkedin.com/in/obaidmughal14](https://www.linkedin.com/in/obaidmughal14)
- Email: m.obaidmughal14@gmail.com
- Repository: https://github.com/obaidmughal14/SEO-Master-Pro

## Live preview

**[Open the live preview](https://obaidasiaone-seo-master-pro-preview.static.hf.space/)**

The preview runs the real React frontend with demo data, so every page and
tool can be explored without a backend or sign-up. Demo login accepts any
email and password, and the demo OTP is `123456`. The full Django backend
in this repository powers the production deployment - see
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Design

Midnight Signal design system by Obaid Mughal - deep ink background,
cyan to violet to fuchsia gradient, Sora display type with Inter body text,
glass cards and a custom orbit-S logo. Fully responsive on phones, tablets
and desktops: collapsible navigation, a phone bottom nav in the dashboard,
fluid type, touch-friendly targets and tables that scroll safely on small
screens.

## What it does

- **Accounts** - sign up, sign in, OTP verification, forgot/reset password,
  and complete-profile flow (`backend/users`, frontend auth pages)
- **LinkedIn profile optimiser** - fetch or input a LinkedIn profile,
  score it, and get optimisation results with history
  (`backend/linkedin_optimizer`, LinkedIn tool pages)
- **LinkedIn post generator** - generate and manage LinkedIn posts from
  the same tool
- **Dashboard** - user dashboard with SEO tools grid and profile pages
  (`backend/dashboard`, frontend dashboard/profile)
- **Plans and payments** - pricing plans, Stripe checkout, payment
  success/failure pages, subscription portal, and email receipts
  (`backend/payment`)
- **Admin panel** - admin user management, plan management, and payment
  management (frontend admin features)
- **Tool Lab** - Local Radar (Google Maps/local SEO), Video Signal
  (YouTube), Article Engine (density, readability, structure) and Site
  Audit (title, meta, headings, alt text), each with transparent
  rule-based scoring computed from the user's own input
- **Background jobs** - Celery worker + Celery Beat on Redis for async
  profile scraping and optimisation jobs

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, Redux Toolkit, React Router, React Hook Form + Zod, Recharts, Axios |
| Backend | Python, Django 5.2, Django REST Framework, Simple JWT |
| Database | PostgreSQL with PostGIS (GeoDjango) |
| Queue | Celery + Redis |
| Payments | Stripe |
| Integrations | LinkedIn OAuth/scraping, Tavily, Apify, Google and AI utility modules in `backend/common` |
| Infra | Docker Compose (backend, database, Redis, Celery, Celery Beat) |

## Project structure

```text
SEO-Master-Pro/
  frontend/                  React + TypeScript + Vite app
    src/features/user/       landing, auth, dashboard, LinkedIn tool, Tool Lab, payment, profile
    src/features/admin/      user, plan, and payment management
    src/services/api/        API clients (auth, users, LinkedIn, payment)
    src/router/              route definitions and protected routes
    public/seo_master_logo.png
  backend/                   Django project (seo_master_pro)
    users/                   accounts, OTP, profile, email templates
    linkedin_optimizer/      profile scoring, optimisation, post generation
    dashboard/               dashboard API
    payment/                 plans, Stripe checkout, receipts
    common/                  shared utilities and cities data importer
    static/seo-master-logo.png
  docs/                      business-logic docs for admin and user flows
  docker-compose.yml         backend + PostGIS + Redis + Celery stack
```

## The eight tools

| Tool | What it scores | Where |
| --- | --- | --- |
| Profile Radar | LinkedIn headline, about, skills and keyword match | LinkedIn optimiser |
| Post Studio | Hook-first LinkedIn post generation from a topic | LinkedIn tool |
| Scan History | Every optimisation run, tracked over time | Dashboard |
| Saved Posts | Generated posts, kept and editable | Dashboard |
| Local Radar | Google Maps/local profile, reviews, photos, services | Tool Lab |
| Video Signal | YouTube title, description, tags, chapters, CTA | Tool Lab |
| Article Engine | Keyword density, Flesch readability, structure | Tool Lab |
| Site Audit | Title, meta, headings, slug, alt text, density | Tool Lab |

Tool Lab scores are transparent and rule-based: every check shows its
weight and the measured value from the user's own input, so a score can
always be traced back to evidence. No invented numbers.

## Documentation

- [docs/API.md](docs/API.md) - every API endpoint
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) - Docker, local and production setup
- [docs/business-logic/](docs/business-logic/) - admin and user flow logic
- [docs/glossary.md](docs/glossary.md) - project glossary

## API routes

```text
/api/users/       accounts and profile
/api/linkedin/    LinkedIn optimiser and post generator
/api/dashboard/   dashboard data
/api/payment/     plans and Stripe payments
/admin/           Django admin
```

## Run it locally

### 1. Backend with Docker

```bash
cp backend/.env.example backend/.env
# fill in backend/.env - at minimum SECRET_KEY, DB_*, and EMAIL_* values
docker compose up --build
```

The API then runs at `http://localhost:8001` (migrations run on start).
PostgreSQL/PostGIS, Redis, the Celery worker, and Celery Beat start with it.

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The app runs at the Vite URL printed in the terminal (default
`http://localhost:5173`) and talks to the API through
`VITE_API_BASE_URL` (default `http://localhost:8001/api`).

### 3. Backend without Docker (optional)

Requires Python, PostgreSQL with PostGIS, and Redis running locally.

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # fill in your values
python manage.py migrate
python manage.py runserver 8001
# in separate terminals:
celery -A seo_master_pro worker -l info
celery -A seo_master_pro beat -l info
```

## Environment variables

Backend (`backend/.env`, see `backend/.env.example` for the full list):
`SECRET_KEY`, `DEBUG`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`,
`DB_PORT`, `EMAIL_*`, `TAVILY_API_KEY`, `CELERY_BROKER_URL`,
`CELERY_RESULT_BACKEND`, `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET`,
`LINKEDIN_REDIRECT_URI`, `APIFY_API_KEY`, `STRIPE_PUBLISHABLE_KEY`,
`STRIPE_SECRET_KEY`, `STRIPE_ENDPOINT_SECRET`.

Frontend (`frontend/.env`): `VITE_API_BASE_URL`.

Never commit a real `.env` file. Only the `.env.example` templates belong
in git.

## Notes before deploying

- Set a fresh `SECRET_KEY` and `DEBUG=False` in production, and replace
  the `your-domain.example` logo URL in the email templates with your
  real domain.
- Add your real domain to `CSRF_TRUSTED_ORIGINS` and `ALLOWED_HOSTS` in
  `backend/seo_master_pro/settings.py`.
- The city dataset ships as `backend/common/cities_data/cities.part1.csv`
  to `cities.part5.csv` (GitHub upload limits); the importer reads the
  parts in order, or rebuild one file with `cat cities.part*.csv > cities.csv`.
- Business-logic documentation for every admin and user flow lives in
  `docs/business-logic/`.

## Author

**Obaid Mughal** - Final Year Project
GitHub: [obaidmughal14](https://github.com/obaidmughal14) -
LinkedIn: [obaidmughal14](https://www.linkedin.com/in/obaidmughal14) -
Email: m.obaidmughal14@gmail.com

## License

MIT - see [LICENSE](LICENSE). Copyright (c) 2026 Obaid Mughal.
