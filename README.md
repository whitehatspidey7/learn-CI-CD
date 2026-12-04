# Simple Express server

A small Node.js server using Express and an `APP_SECRET` loaded from `.env`. The API uses the secret to create an HMAC-SHA256 signature; the secret itself is never sent in the response.

## Setup

1. Install Node.js 18 or newer.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and set a private `APP_SECRET` value. A local development `.env` is included for convenience and is ignored by Git.
4. Start the server with `npm run dev` (auto-restarts on changes) or `npm start`.

The server listens on `http://localhost:3000` by default. Set `PORT` in `.env` to change the port.

## Routes

- `GET /` — basic server welcome message
- `GET /health` — health check JSON
- `GET /api/message` — sample message and HMAC signature generated with `APP_SECRET`

Run the tests with `npm test`.

> Do not commit or deploy the included local development secret. Use a unique, randomly generated secret in every real environment.
