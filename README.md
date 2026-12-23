# Baapu Balance

Baapu Balance is a personal finance dashboard for tracking income, expenses, subscriptions, and savings. The React dashboard uses Redux Toolkit and talks to a protected Express API backed by MongoDB.

## Preview

![Baapu Balance dashboard](https://github.com/user-attachments/assets/36832c77-aa75-42e2-af80-283a4093096c)

![Baapu Balance analytics](https://github.com/user-attachments/assets/6f12fdec-46a4-4dae-930c-d6e675f2ecb1)

## Features

- Email registration, login, session restore, and logout
- Password hashes with bcrypt and signed, HTTP-only session cookies
- User-scoped transaction create, read, update, and delete APIs
- Dashboard metrics and charts calculated from the signed-in user's live transactions
- Subscription data remains browser-local
- Data saved by the previous local-only transaction version is not automatically imported; the old browser storage is left untouched
- Request validation, authentication rate limiting, Helmet headers, and restricted CORS

## Requirements

- Node.js 22.18 or newer
- npm
- MongoDB locally, or a MongoDB Atlas cluster

## Local development

1. Install packages:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env`. Set `MONGODB_URI` to your local MongoDB or Atlas connection string and set `JWT_SECRET` to a random value of at least 32 characters (for example, generate one with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"`). Keep `.env` private and never commit it.

3. Start the API and dashboard in separate terminals:

   ```sh
   npm run dev:api
   ```

   ```sh
   npm run dev
   ```

4. Open the Vite URL (normally `http://localhost:5173`). Vite proxies `/api` requests to the Express API at port 3001.

For Atlas, create a database user and allow the development machine's IP in Atlas Network Access. Keep the connection string in `.env`, not in frontend code.

## API

All JSON request bodies are validated. Transaction endpoints require the session cookie set by registration or login.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/auth/register` | Create account and start session |
| `POST` | `/api/auth/login` | Sign in |
| `POST` | `/api/auth/logout` | Clear the session cookie |
| `GET` | `/api/auth/me` | Restore the current session |
| `GET` | `/api/transactions` | List the signed-in user's transactions |
| `POST` | `/api/transactions` | Create a transaction |
| `PUT` | `/api/transactions/:id` | Update a transaction |
| `DELETE` | `/api/transactions/:id` | Delete a transaction |

Transaction fields: `date` (`YYYY-MM-DD`), positive `amount`, `category`, optional `description`, and `type` (`income` or `expense`). Records are scoped to the authenticated user on every operation.

## Verification

```sh
npm run build
npm run typecheck:api
npm test
npm run lint
```

The API tests use an ephemeral MongoDB instance and exercise authentication, validation, ownership isolation, and transaction CRUD.

## Production deployment

The included Dockerfile builds the frontend and runs the API, which serves both the `/api` routes and the built dashboard from one origin. Deploy the container to a Node/Docker host and configure:

- `MONGODB_URI`: production MongoDB Atlas connection string
- `JWT_SECRET`: unique random secret of at least 32 characters
- `NODE_ENV=production`
- `CLIENT_ORIGIN`: exact public app origin
- `PORT`: set by the hosting provider (defaults to `3001`)

In Atlas, use a dedicated database user with only the required database access and restrict Network Access to the hosting provider's outbound IPs where possible. Configure HTTPS at the host; production session cookies are marked `Secure`. The app is deployment-ready but is not deployed to a hosting account by this repository change.

## Project layout

- `src/`: Vite + React dashboard and Redux state
- `server/src/`: Express app, auth/transaction routes, MongoDB models, and validation
- `server/test/`: API integration tests
