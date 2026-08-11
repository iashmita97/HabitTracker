# 🌱 Sprout — AI Habit Tracker (MERN)

A tiny, working habit tracker. Add a habit, check it off each day, watch your
streak grow 🔥, and tap the AI button for a coaching tip.

## What's inside (only 12 files!)

```
habit-tracker/
├── backend/
│   ├── server.js        <- ALL backend logic: database + API + AI, one file
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx       <- the whole UI
│   │   ├── index.css     <- the whole style
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── vercel.json           <- tells Vercel how to deploy both halves
```

## Run it on your computer first (5 steps)

1. `cd backend` → `npm install`
2. Copy `.env.example` to `.env`, fill in `MONGO_URI` and `GEMINI_API_KEY` (how to get these below)
3. `npm run dev` → backend runs on http://localhost:5000
4. Open a **second terminal**: `cd frontend` → `npm install` → `npm run dev`
5. Open http://localhost:5173 — that's your app!

## Get your 2 free keys (takes ~5 minutes total)

**MongoDB (your database, free forever tier):**
1. Go to mongodb.com/cloud/atlas → sign up free
2. Create a free "M0" cluster
3. Click "Connect" → "Drivers" → copy the connection string
4. Replace `<password>` in it with your real password → that's your `MONGO_URI`

**Gemini AI key (free):**
1. Go to aistudio.google.com/apikey
2. Sign in with Google → "Create API key"
3. Copy it → that's your `GEMINI_API_KEY`

## Deploy for free (Vercel)

1. Push this whole `habit-tracker` folder to a new GitHub repo
2. Go to vercel.com → "Add New Project" → import that repo
3. Before clicking deploy, open **Environment Variables** and add:
   - `MONGO_URI` = your connection string
   - `GEMINI_API_KEY` = your Gemini key
4. Click **Deploy** — wait ~1 minute
5. Vercel gives you a live link like `habit-tracker.vercel.app` — done!

That's it. No servers to manage, nothing to pay for.
