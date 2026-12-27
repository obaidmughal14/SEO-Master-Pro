# SEO Master Pro - deployment guide

Author: Obaid Mughal
Live preview: https://obaidasiaone-seo-master-pro-preview.static.hf.space/
(the preview is the real frontend with demo data; production runs the
full stack below)

## Option 1 - Docker Compose (recommended)

Requirements: Docker with the Compose plugin.

```bash
cp backend/.env.example backend/.env
# edit backend/.env - set SECRET_KEY and any integration keys you use
docker compose up --build
```

Services started:

| Service | Port | Notes |
| --- | --- | --- |
| app (Django) | 8001 | migrations run on start |
| db (PostGIS 17) | internal | data in the `db_data` volume |
| redis | 6379 | Celery broker and result backend |
| celery | - | background worker |
| celery-beat | - | scheduled jobs |

Then run the frontend:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev        # development, http://localhost:5173
npm run build      # production build into frontend/dist
```

## Option 2 - Backend without Docker

Requirements: Python 3.12+, PostgreSQL with PostGIS, Redis.

```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # set DB_HOST etc. to your PostgreSQL
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 8001
celery -A seo_master_pro worker -l info   # separate terminal
celery -A seo_master_pro beat -l info     # separate terminal
```

Verify the backend at any time with:

```bash
python manage.py check
```

## Environment variables

Backend (`backend/.env`): `SECRET_KEY`, `DEBUG`, `DB_NAME`, `DB_USER`,
`DB_PASSWORD`, `DB_HOST`, `DB_PORT`, `EMAIL_BACKEND`, `EMAIL_HOST`,
`EMAIL_PORT`, `EMAIL_USE_TLS`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`,
`DEFAULT_FROM_EMAIL`, `CELERY_BROKER_URL`, `CELERY_RESULT_BACKEND`,
`TAVILY_API_KEY`, `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET`,
`LINKEDIN_REDIRECT_URI`, `LINKEDIN_BOT_USERNAME`, `LINKEDIN_BOT_PASSWORD`,
`APIFY_API_KEY`, `APIFY_ACTOR_ID`, `STRIPE_PUBLISHABLE_KEY`,
`STRIPE_SECRET_KEY`, `STRIPE_ENDPOINT_SECRET`.

Frontend (`frontend/.env`): `VITE_API_BASE_URL` (default
`http://localhost:8001/api`).

Every variable has a safe local default or is optional until its
integration is used - the app boots with only `SECRET_KEY` set.
Never commit a real `.env`.

## Production checklist

1. Fresh `SECRET_KEY`, `DEBUG=False`.
2. Real domain in `ALLOWED_HOSTS` and `CSRF_TRUSTED_ORIGINS`
   (`backend/seo_master_pro/settings.py`).
3. Replace the `your-domain.example` logo URL in email templates.
4. Serve the frontend build (`frontend/dist`) behind HTTPS and point
   `VITE_API_BASE_URL` at the production API.
5. Run Django behind gunicorn (included in requirements) with the
   Celery worker and beat as managed services.
6. Configure the Stripe webhook to `https://your-domain/api/payment/webhooks/stripe/`.
