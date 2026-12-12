import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Minus, Sparkles } from "lucide-react";
import "../styles/Membership.css";

// Placeholder prices: apni asli prices se replace karein (PKR / month)
const plans = [
  { id: "essential", name: "Essential", tagline: "A gentle start to your wellness routine.", base: 8000, cta: "Get started",
    items: ["Selected group classes", "Yoga and mindful movement", "Basic fitness guidance", "Welcoming studio access"] },
  { id: "unlimited", name: "Unlimited", tagline: "More movement, more strength, more choice.", base: 14000, cta: "Choose Unlimited", featured: true,
    items: ["All group classes", "Yoga, Pilates and strength", "Structured progression", "Progress check-ins"] },
  { id: "elite", name: "Elite", tagline: "Everything, with a coach in your corner.", base: 22000, cta: "Go Elite",
    items: ["Everything in Unlimited", "4 personal training sessions", "Nutrition coaching", "Priority class booking"] },
];

const billing = [
  { id: "monthly", label: "Monthly", off: 0, note: "" },
  { id: "quarterly", label: "3 months", off: 0.1, note: "Save 10%" },
  { id: "yearly", label: "12 months", off: 0.2, note: "Save 20%" },
];

const compare = [
  ["Group classes", "Selected", "All", "All"],
  ["Yoga and Pilates", true, true, true],
  ["Strength and conditioning", false, true, true],
  ["Personal training sessions", false, false, "4 / month"],
  ["Nutrition coaching", false, false, true],
  ["Progress check-ins", false, true, true],
  ["Priority booking", false, false, true],
];

const perks = [
  ["No joining fee", "Start today with just your first payment."],
  ["Freeze when you travel", "Pause your plan and pick it up again."],
  ["Bring a friend", "Guest passes on Unlimited and Elite."],
];

const fmt = (n) => Math.round(n).toLocaleString("en-US");

function Cell({ v }) {
  if (v === true) return <Check size={18} aria-label="Included" className="mem-yes" />;
  if (v === false) return <Minus size={18} aria-label="Not included" className="mem-no" />;
  return <span>{v}</span>;
}

export default function Membership() {
  const [period, setPeriod] = useState("monthly");
  const active = billing.find((b) => b.id === period);

  return (
    <main className="mem-page">
      <header className="mem-head">
        <h1>Invest in yourself.</h1>
        <p>Simple plans, no joining fee. Choose how you want to move and change it any time.</p>
      </header>

      {/* BILLING TOGGLE */}
      <div className="mem-toggle" role="group" aria-label="Billing period">
        {billing.map((b) => (
          <button key={b.id} type="button" className={period === b.id ? "is-active" : ""} aria-pressed={period === b.id} onClick={() => setPeriod(b.id)}>
            {b.label}
            {b.note && <small>{b.note}</small>}
          </button>
        ))}
      </div>

      {/* PLANS */}
      <div className="mem-grid">
        {plans.map((p) => (
          <article key={p.id} className={`mem-card ${p.featured ? "is-featured" : ""}`}>
            {p.featured && (
              <span className="mem-badge"><Sparkles size={14} aria-hidden="true" /> Most popular</span>
            )}
            <h3>{p.name}</h3>
            <p className="mem-tagline">{p.tagline}</p>

            <div className="mem-price">
              <span className="mem-cur">PKR</span>
              <strong>{fmt(p.base * (1 - active.off))}</strong>
              <span className="mem-per">/ month</span>
            </div>
            {active.off > 0 && <span className="mem-was">Was PKR {fmt(p.base)} / month</span>}

            <ul className="mem-list">
              {p.items.map((it) => (
                <li key={it}><Check size={17} aria-hidden="true" />{it}</li>
              ))}
            </ul>

            <Link to="/contact" className="mem-btn">
              {p.cta} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <p className="mem-pt">Prefer single sessions? Personal training starts from PKR 3,500 per session.</p>

      {/* COMPARE */}
      <section className="mem-compare" aria-labelledby="mem-compare-title">
        <h2 id="mem-compare-title">Compare plans</h2>
        <div className="mem-table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col"><span className="mem-sr">Feature</span></th>
                {plans.map((p) => (
                  <th scope="col" key={p.id} className={p.featured ? "is-featured" : ""}>{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compare.map(([label, ...vals]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {vals.map((v, i) => (
                    <td key={i} className={plans[i].featured ? "is-featured" : ""}><Cell v={v} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* PERKS */}
      <section className="mem-perks">
        {perks.map(([t, d]) => (
          <div key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="mem-cta">
        <h2>Not sure which plan fits?</h2>
        <p>Book a free consultation and a coach will help you choose.</p>
        <Link to="/contact" className="mem-btn">
          Book a free consultation <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}