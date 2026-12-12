import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Clock, Users, Star, ArrowRight, SlidersHorizontal } from "lucide-react";
import "../styles/Classes.css";

const classes = [
  {
    id: 1,
    title: "Strength & Sculpt",
    description:
      "Build lean muscle and lasting strength with coached lifting sessions designed around steady progress.",
    duration: "60-90 min",
    size: "8-12 people",
    level: "All Levels",
    popular: true,
    points: ["Free weights training", "Progressive overload", "Muscle building techniques"],
  },
  {
    id: 2,
    title: "Cardio & Conditioning",
    description:
      "Mix interval cardio with strength circuits for a full-body workout that lifts your energy and endurance.",
    duration: "60 min",
    size: "10-15 people",
    level: "All Levels",
    popular: true,
    points: ["Cardio intervals", "Strength circuits", "Fat burning"],
  },
  {
    id: 3,
    title: "Martial Arts Flow",
    description:
      "Learn striking, grappling and self-defense basics in a focused class that builds confidence and control.",
    duration: "90 min",
    size: "8-12 people",
    level: "Beginner to Advanced",
    popular: false,
    points: ["Boxing techniques", "Grappling", "Self-defense"],
  },
  {
    id: 4,
    title: "Nutrition Coaching",
    description:
      "Personal meal planning from certified nutritionists to match your training and reach your health goals.",
    duration: "Consultation",
    size: "Individual",
    level: "All Levels",
    popular: false,
    points: ["Personalized meal plans", "Nutrition education", "Progress tracking"],
  },
  {
    id: 5,
    title: "Functional Training",
    description:
      "High-intensity functional workouts that combine lifting, cardio and bodyweight movements for real-world strength.",
    duration: "60 min",
    size: "12-15 people",
    level: "Intermediate to Advanced",
    popular: true,
    points: ["Functional movements", "High intensity", "Community training"],
  },
  {
    id: 6,
    title: "Personal Training",
    description:
      "One-on-one sessions with a certified trainer, built around your goals, schedule and pace.",
    duration: "60 min",
    size: "1-on-1",
    level: "All Levels",
    popular: false,
    points: ["Personalized programs", "Dedicated trainer", "Flexible scheduling"],
  },
];

const levels = ["All", "All Levels", "Beginner to Advanced", "Intermediate to Advanced"];

export default function Classes() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("All");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return classes.filter((c) => {
      const matchesLevel = level === "All" || c.level === level;
      const matchesQuery =
        !q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
      return matchesLevel && matchesQuery;
    });
  }, [query, level]);

  return (
    <main className="classes-page">
      <header className="classes-head">
        <h1>OUR PROGRAMS</h1>
        <p>Find the class that fits your goals, your level and your week.</p>
      </header>

      {/* SEARCH + FILTERS */}
      <div className="classes-toolbar">
        <label className="classes-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search classes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search classes"
          />
        </label>

        <div className="classes-filters" role="group" aria-label="Filter by level">
          {levels.map((l) => (
            <button
              key={l}
              type="button"
              className={`filter-chip ${level === l ? "is-active" : ""}`}
              aria-pressed={level === l}
              onClick={() => setLevel(l)}
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* GRID */}
      {visible.length > 0 ? (
        <div className="classes-grid">
          {visible.map((c) => (
            <article className="cls-card" key={c.id}>
              {c.popular && (
                <span className="cls-badge">
                  <Star size={14} aria-hidden="true" /> Popular
                </span>
              )}

              <h3>{c.title}</h3>
              <p className="cls-desc">{c.description}</p>

              <div className="cls-meta">
                <span>
                  <Clock size={16} aria-hidden="true" /> {c.duration}
                </span>
                <span>
                  <Users size={16} aria-hidden="true" /> {c.size}
                </span>
              </div>

              <span className="cls-level">{c.level}</span>

              <ul className="cls-points">
                {c.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>

              <div className="cls-foot">
                <Link to="/contact" className="cls-book">
                  Book Now <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="classes-empty">
          <h3>No classes match your search</h3>
          <p>Try a different word or switch the level filter back to All.</p>
          <button
            type="button"
            className="cls-book"
            onClick={() => {
              setQuery("");
              setLevel("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}