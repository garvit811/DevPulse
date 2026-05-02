# DevPulse MVP

DevPulse turns five raw engineering metrics into a short human-readable story and concrete next steps for developers and managers.

## Run Locally

Install dependencies once:

```bash
cd backend
npm install
cd ../frontend
npm install
```

Start the backend:

```bash
cd backend
npm start
```

Start the frontend in a second terminal:

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`.

## Ports

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`
- API proxy: frontend `/api/*` requests are forwarded to the backend.
