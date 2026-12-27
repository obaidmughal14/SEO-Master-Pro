# SEO Master Pro - API reference

Base URL (local Docker): `http://localhost:8001`
Authentication: JWT bearer token from `/api/users/login/` (Simple JWT),
sent as `Authorization: Bearer <access-token>`.

## Users - `/api/users/`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `register/` | Create an account |
| POST | `login/` | Sign in, returns access + refresh tokens |
| POST | `login/google/` | Google sign-in |
| POST | `login/refresh/` | Refresh the access token |
| POST | `otp/` | Generate a one-time password |
| POST | `verify-otp/` | Verify the OTP |
| POST | `reset-password/` | Reset a forgotten password |
| POST | `change-password/` | Change password while signed in |
| GET/PATCH | `me/` | Read or update the current user |
| GET | `me/user-resource/` | Current user resource summary |

## LinkedIn optimiser - `/api/linkedin/`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `profile/input/` | Save a manually entered profile snapshot |
| POST | `profile/fetch-url/` | Fetch a profile from its LinkedIn URL |
| GET | `profiles/` | List saved profile snapshots |
| DELETE | `profile/<id>/` | Delete a snapshot |
| GET | `oauth/authorize/` | Start LinkedIn OAuth |
| GET | `oauth/callback/` | LinkedIn OAuth callback |
| POST | `optimize/` | Start an optimisation job (Celery) |
| GET | `job/<id>/` | Optimisation job status |
| GET | `result/<id>/` | Optimisation result for a job |
| GET | `optimization/<id>/` | Optimisation detail |
| GET | `history/` | Optimisation history |
| POST | `posts/generate/` | Generate a LinkedIn post |
| CRUD | `posts/` | Saved posts |

## Dashboard and admin - `/api/dashboard/`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `counts/` | Dashboard headline counts |
| GET | `signups-graph/` | User signups over time |
| GET | `module-usage/` | Tool/module usage graph |
| GET | `users/` | Admin: list users |
| GET/PATCH/DELETE | `users/<id>/` | Admin: manage one user |
| GET | `payments/` | Admin: list payments |

## Payments - `/api/payment/`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `stripe-public-key/` | Stripe publishable key for the frontend |
| POST | `create-checkout-session/` | Start Stripe checkout for a plan |
| POST | `cancel-subscription/` | Cancel the current subscription |
| POST | `webhooks/stripe/` | Stripe webhook receiver |
| POST | `customer-portal/` | Stripe customer portal session |
| GET | `my-payments/` | Current user payment history |
| GET | `superadmin/payments/` | Superadmin payment list |
| CRUD | `plans/` | Subscription plans (router) |
| GET | `success/` / `cancel/` | Post-checkout landing pages |

## Tool Lab (frontend scoring engines)

Local Radar, Video Signal, Article Engine and Site Audit run entirely in
the frontend (`frontend/src/features/user/tools/analysis.ts`) with
transparent rule-based scoring - no API call, instant results, and every
check shows its weight and measured value.
