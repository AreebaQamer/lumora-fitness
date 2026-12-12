import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Play, X } from "lucide-react";
import "../styles/Trainers.css";

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

// Placeholder: asli trainers ke naam, photos aur details se replace karein
const trainers = [
  { name: "Ayesha Khan", group: "Yoga & Pilates", role: "Lead Yoga Coach", years: 8, bio: "Guides mindful movement sessions focused on posture, balance and breath.", tags: ["Power Yoga", "Pilates", "Mobility"], image: img("photo-1571019613454-1cb2f99b2d8b") },
  { name: "Hamza Ali", group: "Strength", role: "Strength Coach", years: 10, bio: "Builds steady, safe strength plans for every level, from first lift to personal best.", tags: ["Free Weights", "Progressive Overload"], image: img("photo-1534438327276-14e5300c3a48") },
  { name: "Sana Malik", group: "Conditioning", role: "Conditioning Coach", years: 6, bio: "Runs high-energy cardio and circuit classes that keep every session fresh.", tags: ["Cardio", "Circuits", "Endurance"], image: img("photo-1594381898411-846e7d193883") },
  { name: "Bilal Ahmed", group: "Strength", role: "Personal Trainer", years: 7, bio: "One-on-one coaching built around your goals, schedule and pace.", tags: ["Personal Training", "Muscle Building"], image: img("photo-1517836357463-d25dfeac3438") },
  { name: "Mehak Raza", group: "Yoga & Pilates", role: "Pilates Instructor", years: 5, bio: "Focuses on core control, flexibility and injury-aware movement.", tags: ["Pilates", "Core", "Posture"], image: img("photo-1599447421416-3414500d18a5") },
  { name: "Zainab Sheikh", group: "Nutrition", role: "Nutrition Coach", years: 9, bio: "Creates practical meal plans that fit your training and your life.", tags: ["Meal Plans", "Nutrition Education"], image: img("photo-1575052814086-f385e2e2ad1b") },
];

// Hover par video chalti hai, "Watch workout" par poori video modal mein khulti hai
function TrainerMedia({ t, onWatch }) {
  const ref = useRef(null);
  const play = () => ref.current?.play().catch(() => {});
  const stop = () => {
    const v = ref.current;
    if (v) { v.pause(); v.currentTime = 0; }
  };
  return (
    <div className="trn-photo" onMouseEnter={play} onMouseLeave={stop}>
      <img src={t.image} alt={`${t.name}, ${t.role}`} loading="lazy" decoding="async" />
      {t.video && <video ref={ref} src={t.video} poster={t.image} muted loop playsInline preload="none" aria-hidden="true" />}
      <span className="trn-years">
        <Award size={14} aria-hidden="true" /> {t.years} yrs experience
      </span>
      {t.video && (
        <button type="button" className="trn-watch" onClick={() => onWatch(t)}>
          <Play size={15} aria-hidden="true" /> Watch workout
        </button>
      )}
    </div>
  );
}

const groups = ["All", "Yoga & Pilates", "Strength", "Conditioning", "Nutrition"];

export default function Trainers() {
  const [group, setGroup] = useState("All");
  const [playing, setPlaying] = useState(null);

  useEffect(() => {
    if (!playing) return;
    const onKey = (e) => e.key === "Escape" && setPlaying(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing]);
  const visible = trainers.filter((t) => group === "All" || t.group === group);

  return (
    <main className="trn-page">
      <header className="trn-head">
        <h1>Meet Our Trainers</h1>
        <p>Certified coaches who plan your progress with you, at every level.</p>
      </header>

      <div className="trn-filters" role="group" aria-label="Filter trainers by specialty">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            className={`trn-chip ${group === g ? "is-active" : ""}`}
            aria-pressed={group === g}
            onClick={() => setGroup(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="trn-grid">
        {visible.map((t) => (
          <article className="trn-card" key={t.name}>
            <TrainerMedia t={t} onWatch={setPlaying} />
            <div className="trn-body">
              <h3>{t.name}</h3>
              <span className="trn-role">{t.role}</span>
              <p>{t.bio}</p>
              <ul className="trn-tags">
                {t.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <Link to="/contact" className="trn-book">
                Book with {t.name.split(" ")[0]} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="trn-cta">
        <h2>Not sure who to train with?</h2>
        <p>Tell us your goal and we will match you with the right coach.</p>
        <Link to="/contact" className="trn-book">
          Book a free consultation <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
      {playing && (
        <div className="trn-modal" role="dialog" aria-modal="true" aria-label={`${playing.name} workout video`} onClick={() => setPlaying(null)}>
          <div className="trn-modal-box" onClick={(e) => e.stopPropagation()}>
            <video src={playing.video} poster={playing.image} controls autoPlay playsInline />
            <button type="button" className="trn-close" onClick={() => setPlaying(null)} aria-label="Close video">
              <X size={20} aria-hidden="true" />
            </button>
            <p>{playing.name} · {playing.role}</p>
          </div>
        </div>
      )}
    </main>
  );
}