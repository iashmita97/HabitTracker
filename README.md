# 🌱 Sprout — AI-Powered Habit Tracker

A minimal, full-stack habit tracker that helps you build daily habits, track streaks, and get AI-generated coaching tips based on your progress.

**Live Demo:** https://habittracker-1-7vzk.onrender.com

*(Free hosting — the backend may take ~50 seconds to wake up on first load if it's been idle.)*

---

## ✨ Features

- Add habits you want to build
- Check off each habit daily with one tap
- Streak tracking — see consecutive days completed 🔥
- AI coaching tips — powered by Google Gemini, gives short personalized motivational advice based on your current habits and streaks
- Clean, minimal, mobile-friendly interface

---

## 🛠️ Tech Stack

**Frontend:** React (Vite), plain CSS — no UI framework, custom design

**Backend:** Node.js + Express

**Database:** MongoDB via Mongoose — stores habits and completion history

**AI:** Google Gemini API — generates the coaching tips

**Hosting (all free tier):** Render for both backend (Web Service) and frontend (Static Site), MongoDB Atlas for the database

---

## 📁 Project Structure

habit-tracker/

├── backend/

│ ├── server.js # Express API: habit CRUD + AI tip endpoint + DB connection

│ ├── package.json

│ └── .env.example # template for required environment variables

│
├── frontend/

│ ├── src/

│ │ ├── App.jsx # main UI: habit list, add/check/delete, AI button

│ │ ├── index.css # all styling

│ │ └── main.jsx # React entry point

│ ├── index.html

│ ├── package.json

│ └── vite.config.js

│

├── .gitignore

└── README.md

---

## ⚙️ How It Works

1. The **frontend** (React) displays your habits and sends requests to the backend whenever you add, check off, or delete a habit.
2. The **backend** (Express) handles those requests and reads/writes habit data in **MongoDB**.
3. When you tap **"Get an AI coaching tip,"** the backend sends your current habits and streaks to **Google Gemini**, which replies with a short, personalized tip.
4. The frontend and backend are deployed as two separate services on **Render**, connected via an environment variable (`VITE_API_URL`) that tells the frontend where the backend lives.

---

## 📌 Notes

- Built as a small, learning-friendly project — intentionally kept to a handful of files.
- Free-tier hosting means the backend sleeps after 15 minutes of inactivity; the first request afterward can be slow, then runs normally.
