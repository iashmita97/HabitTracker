import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "";

export default function App() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState("");
  const [loading, setLoading] = useState(true);
  const [tip, setTip] = useState("");
  const [tipLoading, setTipLoading] = useState(false);

  async function loadHabits() {
    setLoading(true);
    const res = await fetch(`${API}/api/habits`);
    const data = await res.json();
    setHabits(data);
    setLoading(false);
  }

  useEffect(() => {
    loadHabits();
  }, []);

  async function addHabit(e) {
    e.preventDefault();
    if (!newHabit.trim()) return;
    await fetch(`${API}/api/habits`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newHabit }),
    });
    setNewHabit("");
    loadHabits();
  }

  async function toggleHabit(id) {
    await fetch(`${API}/api/habits/${id}/toggle`, { method: "PATCH" });
    loadHabits();
  }

  async function deleteHabit(id) {
    await fetch(`${API}/api/habits/${id}`, { method: "DELETE" });
    loadHabits();
  }

  async function getAiTip() {
    setTipLoading(true);
    setTip("");
    const res = await fetch(`${API}/api/ai/tip`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ habits }),
    });
    const data = await res.json();
    setTip(data.tip);
    setTipLoading(false);
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-mark" aria-hidden="true">
          <svg viewBox="0 0 60 60" width="42" height="42">
            <path
              d="M30 54C30 54 10 40 10 24C10 14 18 8 26 12C28 13 30 16 30 16C30 16 32 13 34 12C42 8 50 14 50 24C50 40 30 54 30 54Z"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="2.5"
            />
            <path d="M30 16V54" stroke="var(--gold)" strokeWidth="2" opacity="0.5" />
          </svg>
        </div>
        <h1>Sprout</h1>
        <p className="tagline">Small habits, tended daily, grow into something big.</p>
      </header>

      <main className="content">
        <form className="add-form" onSubmit={addHabit}>
          <input
            type="text"
            placeholder="e.g. Drink 2L water"
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
          />
          <button type="submit">Plant it</button>
        </form>

        {loading ? (
          <p className="empty">Loading your habits…</p>
        ) : habits.length === 0 ? (
          <p className="empty">No habits yet — plant your first one above.</p>
        ) : (
          <ul className="habit-list">
            {habits.map((h) => (
              <li key={h._id} className={`habit-row ${h.doneToday ? "done" : ""}`}>
                <button
                  className="check"
                  onClick={() => toggleHabit(h._id)}
                  aria-label={h.doneToday ? "Mark as not done today" : "Mark as done today"}
                >
                  {h.doneToday ? "?" : ""}
                </button>
                <div className="habit-info">
                  <span className="habit-name">{h.name}</span>
                  <span className="habit-streak">
                    {h.streak > 0 ? `?? ${h.streak} day streak` : "Start today"}
                  </span>
                </div>
                <button className="delete" onClick={() => deleteHabit(h._id)} aria-label="Delete habit">
                  ?
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="ai-box">
          <button className="ai-button" onClick={getAiTip} disabled={tipLoading}>
            {tipLoading ? "Thinking…" : "? Get an AI coaching tip"}
          </button>
          {tip && <p className="ai-tip">{tip}</p>}
        </div>
      </main>

      <footer className="footer">Built with the MERN stack + Gemini AI</footer>
    </div>
  );
}
