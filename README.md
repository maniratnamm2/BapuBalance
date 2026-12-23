# BapuBalance

BapuBalance is a personal finance dashboard for tracking income, expenses, subscriptions, and savings. The React dashboard uses Redux Toolkit and communicates with a protected Express API backed by MongoDB.

## Preview

![Baapu Balance dashboard](https://github.com/user-attachments/assets/36832c77-aa75-42e2-af80-283a4093096c)

![Baapu Balance analytics](https://github.com/user-attachments/assets/6f12fdec-46a4-4dae-930c-d6e675f2ecb1)

## Features

- Email registration, login, session restore, and logout.
- Password hashing with bcrypt and signed, HTTP-only session cookies.
- User-scoped transaction CRUD APIs.
- Dashboard metrics and charts calculated from the signed-in user's transactions.
- Subscription data stored locally in the browser.
- Request validation, authentication rate limiting, Helmet security headers, and restricted CORS.
- Transaction ownership isolation to prevent users from accessing other users' records.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcrypt, HTTP-only cookies
- **Testing:** Jest, Supertest, MongoDB Memory Server

## Requirements

- Node.js 22.18 or newer
- npm
- MongoDB locally or a MongoDB Atlas cluster

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env`.

Configure:
- `MONGODB_URI` – MongoDB connection string.
- `JWT_SECRET` – random secret of at least 32 characters.

Generate a secret using:

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

Keep `.env` private and never commit it.

3. Start the backend:

```bash
npm run dev:api
```

4. Start the frontend in another terminal:

```bash
npm run dev
```

5. Open the Vite development URL:

```text
http://localhost:5173
```

Vite proxies `/api` requests to the Express API running on port 3001.

For MongoDB Atlas, create a database user and allow your development machine's IP in Atlas Network Access.

## API Endpoints

All JSON request bodies are validated. Transaction endpoints require the session cookie established during registration or login.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Register and start session |
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/auth/logout` | Clear session cookie |
| GET | `/api/auth/me` | Restore current session |
| GET | `/api/transactions` | List user transactions |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |

Transaction fields:

- `date` – YYYY-MM-DD
- `amount` – positive number
- `category` – transaction category
- `description` – optional description
- `type` – income or expense

Every transaction operation is scoped to the authenticated user.

## Verification

Run the following commands:

```bash
npm run build
npm run typecheck:api
npm test
npm run lint
```

The API tests use an ephemeral MongoDB instance and cover authentication, validation, ownership isolation, and transaction CRUD.

## Deployment Status

The application currently supports local development with React and Express connected to MongoDB.

Production deployment and Docker containerization have not yet been implemented.

The following configuration will be needed when preparing for production:

- `MONGODB_URI` – production MongoDB connection string.
- `JWT_SECRET` – unique, securely generated secret.
- `NODE_ENV=production`
- `CLIENT_ORIGIN` – allowed frontend origin.
- `PORT` – hosting provider port, defaulting to 3001.

Production deployment should include HTTPS, secure session cookies, restricted database access, and appropriate environment variable management.

## Project Structure

```text
BapuBalance/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── store/
├── server/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── middleware/
│   └── test/
├── .env.example
├── package.json
└── README.md
```

---

**BapuBalance – Building better visibility into personal finances through full-stack engineering.**
