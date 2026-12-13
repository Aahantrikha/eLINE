# Local test access

No shared login credentials are published in this guide. Any credential committed to Git should be treated as public and rotated if active.

## Configure access

1. Create a private `.env` file from `.env.example`.
2. Set your own `ADMIN_EMAIL`, a strong `ADMIN_PASSWORD`, and a strong `JWT_SECRET`.
3. Replace the fallback auth values in `server/auth.js` before exposing the application.
4. Seed demo business data with `npm run db:seed`; the separate `npm run seed:barber` command provisions demo barber data.

Demo data and accounts are for local testing only. Do not use them for real customer or business records.
