// ============================================
// HABIT TRACKER BACKEND - one simple file
// Does 2 jobs:
//   1. Save/load/update/delete habits in MongoDB
//   2. Ask Google Gemini (AI) for a short motivational tip
// ============================================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ---------- 1. CONNECT TO DATABASE ----------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

// ---------- 2. HABIT MODEL (what a habit looks like in the DB) ----------
const habitSchema = new mongoose.Schema({
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  // list of "YYYY-MM-DD" strings, one for every day the habit was completed
  completedDates: { type: [String], default: [] },
});

const Habit = mongoose.model("Habit", habitSchema);

// helper: today's date as "YYYY-MM-DD"
function todayStr() {
  return new Date().toISOString().split("T")[0];
}

// helper: count current streak (consecutive days up to today)
function calcStreak(completedDates) {
  const set = new Set(completedDates);
  let streak = 0;
  let cursor = new Date();
  while (true) {
    const dateStr = cursor.toISOString().split("T")[0];
    if (set.has(dateStr)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

// ---------- 3. HABIT ROUTES (CRUD) ----------

// GET all habits (with streak + "done today" attached)
app.get("/api/habits", async (req, res) => {
  try {
    const habits = await Habit.find().sort({ createdAt: -1 });
    const today = todayStr();
    const withExtras = habits.map((h) => ({
      _id: h._id,
      name: h.name,
      completedDates: h.completedDates,
      streak: calcStreak(h.completedDates),
      doneToday: h.completedDates.includes(today),
    }));
    res.json(withExtras);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE a new habit
app.post("/api/habits", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: "Habit name is required" });
    }
    const habit = await Habit.create({ name: name.trim() });
    res.status(201).json(habit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// TOGGLE today's completion for a habit
app.patch("/api/habits/:id/toggle", async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit) return res.status(404).json({ error: "Habit not found" });

    const today = todayStr();
    if (habit.completedDates.includes(today)) {
      habit.completedDates = habit.completedDates.filter((d) => d !== today);
    } else {
      habit.completedDates.push(today);
    }
    await habit.save();
    res.json({
      ...habit.toObject(),
      streak: calcStreak(habit.completedDates),
      doneToday: habit.completedDates.includes(today),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a habit
app.delete("/api/habits/:id", async (req, res) => {
  try {
    await Habit.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- 4. AI ROUTE (the smart part) ----------
// Sends the user's habits + streaks to Google Gemini (free tier)
// and asks for one short, friendly motivational tip.
app.post("/api/ai/tip", async (req, res) => {
  try {
    const { habits } = req.body; // array of { name, streak, doneToday }

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        tip: "Add a GEMINI_API_KEY in your backend .env to unlock real AI tips! For now: small consistent steps beat big rare efforts. Keep going!",
      });
    }

    const summary =
      habits && habits.length
        ? habits
            .map((h) => `${h.name} (streak: ${h.streak} days, done today: ${h.doneToday})`)
            .join("; ")
        : "no habits yet";

    const prompt = `You are a friendly, upbeat habit coach. Here is the user's habit data: ${summary}. In 2 short sentences (max 40 words total), give one specific, encouraging, actionable tip. No markdown, no emojis, just plain warm text.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await response.json();
    const tip =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "Keep showing up, even small steps count!";

    res.json({ tip });
  } catch (err) {
    console.error("AI tip error:", err.message);
    res.json({ tip: "Couldn't reach the AI right now, but you've got this — keep your streak alive!" });
  }
});

// ---------- 5. START SERVER (local dev only) ----------
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

// Export for Vercel serverless
module.exports = app;
