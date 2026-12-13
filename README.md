# eLINE — Smart Queue Management

eLINE is a queue management prototype for barbershops and salons. It contains a Vite single-page client and a Node.js/Express API backed by PostgreSQL through Prisma.

## What the source implements

- Customer queue join and status lookup, with token numbers and estimated wait calculations.
- Barber workflows for queue approval, service start/completion, and service management.
- Shop application and admin review flows.
- Queue update broadcasts through WebSockets.
- Optional SMS and WhatsApp notifications; when provider credentials are absent, the notification service uses mock mode.
- Optional Gemini-powered analytics insights.
- Shop QR-code generation, document uploads, and service listing.

The project contains these flows in source, but they have not been tested end to end as part of this documentation review.

## Technology

- Frontend: Vite 5, vanilla JavaScript modules, HTML, and CSS.
- Backend: Node.js, Express 4, Prisma 5, PostgreSQL, and WebSocket (`ws`).
- Integrations: optional Twilio, WhatsApp Business API, and Google Gemini.

## Repository layout

```text
.
├── src/                  # Browser UI modules and styles
├── server/
│   ├── index.js          # API routes and WebSocket server
│   ├── auth.js            # JWT and role middleware
│   ├── database.js        # Prisma client
│   ├── notifications.js   # SMS/WhatsApp provider and mock mode
│   └── automations.js
├── prisma/
│   ├── schema.prisma
│   └── seed.js
├── docs/                 # API and deployment notes
└── package.json
```

## Local setup

Prerequisites: Node.js 18 or later, npm, and a PostgreSQL database.

1. Install dependencies from the repository root:

   ```bash
   npm install
   ```

2. Create a private `.env` file from `.env.example`. Configure `DATABASE_URL`, `JWT_SECRET`, and `ADMIN_PASSWORD` at minimum. Add provider credentials only if you intend to use those services. Replace all example values with private values and do not commit `.env`.

   The server has fallback authentication values when environment variables are absent. Override them in every environment, and replace the hard-coded fallback in `server/auth.js` before exposing a deployment.

3. Generate the Prisma client, apply the schema to the configured database, and optionally seed demo data:

   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```

   The package also provides `npm run seed:barber` for the demo barber account. Treat seeded/demo access as public; never reuse it for real shops.

4. Start the frontend and API:

   ```bash
   npm run dev:all
   ```

   The Vite frontend uses port 5173 and the API defaults to port 3000. To run them separately, use `npm run dev` and `npm run server` in separate terminals.

## Useful commands

```bash
npm run dev             # Vite frontend
npm run server          # Express API
npm run dev:all         # Run both
npm run build           # Build frontend assets
npm run preview         # Preview the frontend build
npm run db:generate     # Generate Prisma client
npm run db:push         # Apply schema to the database
npm run db:seed         # Seed demo business/services
npm run db:studio       # Open Prisma Studio
```

The package does not define an automated test script. No tests or deployment commands were run for this documentation update.

## API areas

The API includes queue operations, public shop/business/service reads, application submission, barber login and management, admin review/management, analytics, document upload, and `GET /api/health`. Routes are implemented in `server/index.js`; see `docs/API.md` for the existing route notes.

## Deployment and availability

The repository includes Render, Railway, Vercel, and Docker deployment files and guides. They have not been verified against current provider settings. The previously documented Render URL did not respond before the HTTP check timed out on 2026-12-13, so no live deployment is claimed here.

## Security and demo credentials

The repository previously included demo login details in documentation. Those values are omitted here because any credentials committed to a repository should be treated as public. Rotate them if they are active. The server also contains fallback auth values; set private environment values and remove the fallback before using the project with real users or data.

## License

See [LICENSE](LICENSE).
