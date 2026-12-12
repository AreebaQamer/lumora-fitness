import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, MoveRight, Sparkles, Dumbbell, Heart, Activity, Plus, Award, Users, Target, ShieldCheck, Check, Quote, Star } from "lucide-react";
import "../styles/home.css";
import "../styles/why-choose.css";
import "../styles/feedback.css";

const img = (id, w = 1100) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=90`;

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};
const reveal = { variants: fadeUp, initial: "hidden", whileInView: "visible", viewport: { once: true } };

const heroSlides = [
  { image: img("photo-1518611012118-696072aa579a", 2200), eyebrow: "THE ART OF MOVEMENT", first: "STRONGER", highlight: "BODY.", last: "CALMER SOUL.", description: "A space to move with purpose, build strength and discover your best self." },
  { image: img("photo-1544367567-0f2fcb009e0b", 2200), eyebrow: "FIND YOUR BALANCE", first: "MOVE WITH", highlight: "PURPOSE.", last: "LIVE WITH EASE.", description: "Reconnect with your body through mindful movement and intentional wellness." },
  { image: img("photo-1545389336-cf090694435e", 2200), eyebrow: "STRENGTH STARTS HERE", first: "DISCOVER", highlight: "YOUR POWER.", last: "OWN YOUR JOURNEY.", description: "Build confidence, embrace your strength and become your best self." },
];

const classes = [
  { number: "01", name: "POWER YOGA", description: "Find your strength through mindful movement, balance and flowing sequences.", image: img("photo-1575052814086-f385e2e2ad1b"), alt: "Yoga practice in a peaceful wellness setting", icon: <Heart aria-hidden="true" />, time: "50 MIN" },
  { number: "02", name: "STRENGTH", description: "Build power, confidence and endurance with thoughtfully guided workouts.", image: img("photo-1581009146145-b5ef050c2e1e"), alt: "Strength training workout", icon: <Dumbbell aria-hidden="true" />, time: "45 MIN" },
  { number: "03", name: "PILATES", description: "Improve flexibility, posture and body control through intentional movement.", image: img("photo-1599447421416-3414500d18a5"), alt: "Calming Pilates workout", icon: <Activity aria-hidden="true" />, time: "40 MIN" },
];

const plans = [
  { tag: "01 / START HERE", icon: <Heart size={25} />, name: "ESSENTIAL", tagline: "A beautiful beginning to your wellness journey.", price: "PKR 8,000", unit: "/ month", cta: "GET STARTED", items: ["Access to selected group classes", "Yoga and mindful movement sessions", "Basic fitness guidance", "Supportive wellness environment"] },
  { tag: "02 / GO FURTHER", featured: true, icon: <Sparkles size={25} />, name: "UNLIMITED", tagline: "More movement. More strength. More possibilities.", price: "PKR 14,000", unit: "/ month", cta: "CHOOSE UNLIMITED", items: ["Access to all group classes", "Yoga, Pilates and strength sessions", "Structured fitness progression", "Wellness and progress guidance"] },
  { tag: "03 / YOUR OWN PACE", icon: <Dumbbell size={25} />, name: "PERSONAL TRAINING", tagline: "Focused attention for your individual goals.", price: "PKR 3,500", unit: "/ session", cta: "ENQUIRE NOW", items: ["One-to-one training sessions", "Personalized workout guidance", "Strength and conditioning focus", "Individual progress tracking"] },
];

// Placeholder: apne asli trainers ke naam aur photos lagayein
const trainers = [
  { name: "Ayesha Khan", role: "YOGA & PILATES", bio: "Mindful movement coach focused on posture, balance and breath.", image: img("photo-1571019613454-1cb2f99b2d8b") },
  { name: "Hamza Ali", role: "STRENGTH", bio: "Builds steady, safe strength plans for every level.", image: img("photo-1534438327276-14e5300c3a48") },
  { name: "Sana Malik", role: "CONDITIONING", bio: "Cardio and conditioning classes that keep energy high.", image: img("photo-1594381898411-846e7d193883") },
];

// Placeholder: asli member reviews, naam aur rating se replace karein
const stories = [
  { quote: "I came in nervous and left feeling capable. The coaches notice everything.", name: "Areeba S.", detail: "Strength class" },
  { quote: "The classes are small enough that I always get real feedback on my form.", name: "Usman R.", detail: "Pilates" },
  { quote: "It finally feels like a routine I look forward to, not one I force myself into.", name: "Hira M.", detail: "Unlimited plan" },
  { quote: "My back pain is gone and my posture has changed completely in two months.", name: "Zeeshan A.", detail: "Personal training" },
  { quote: "Calm, clean and welcoming. I never feel judged, even as a total beginner.", name: "Maryam K.", detail: "Power Yoga" },
  { quote: "The nutrition plan actually fits my life, so I can keep it up.", name: "Daniyal H.", detail: "Nutrition coaching" },
];

// Cards ki ek row jo lagatar side par chalti hai (list 2 dafa, taake loop beech se na tute)

function FeedbackRow({ items, reverse = false }) {
  const doubled = [...items, ...items];

  return (
    <div className="fb-row">
      <div className={`fb-track ${reverse ? "is-reverse" : ""}`}>
        {doubled.map((st, i) => (
          <figure
            className="fb-card"
            key={`${st.name}-${i}`}
            aria-hidden={i >= items.length ? "true" : undefined}
          >
            <div className="fb-card-top">
              <div className="fb-stars" role="img" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star
                    key={n}
                    size={16}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <Quote className="fb-quote" size={30} aria-hidden="true" />
            </div>

            <blockquote>{st.quote}</blockquote>

            <figcaption>
              <span className="fb-avatar" aria-hidden="true">
                {st.name[0]}
              </span>
              <span className="fb-author">
                <strong>{st.name}</strong>
                <small>{st.detail}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

const faqs = [
  { q: "I'm a complete beginner. Can I join?", a: "Yes. Most classes are open to all levels, and your coach will adjust each movement to suit you." },
  { q: "Can I try a class before choosing a plan?", a: "Book a first session from the contact page and we will help you pick the right class." },
  { q: "What should I bring?", a: "Comfortable clothes, a water bottle and a towel. Mats are available in the studio." },
  { q: "Can I switch plans later?", a: "Yes. Talk to the front desk and we will move you to a plan that fits your routine." },
];

// Placeholder: apne asli numbers aur points se replace karein
const pillars = [
  { icon: <Award size={24} />, title: "Certified coaches", text: "Every class is led by trained professionals who correct your form and keep you safe." },
  { icon: <Users size={24} />, title: "Small group classes", text: "Limited class sizes mean real attention, real feedback and a community you know by name." },
  { icon: <Target size={24} />, title: "Plans built around you", text: "We start with your goals and your level, then adjust your programme as you progress." },
  { icon: <ShieldCheck size={24} />, title: "Safe and welcoming", text: "A calm, judgement-free studio where beginners and experienced members train side by side." },
];
const whyPoints = ["Free first consultation and movement check", "Classes for every level, from beginner to advanced", "Flexible plans with no joining fee", "Clear progress check-ins every month"];
const whyStats = [
  { to: 6, suffix: "", label: "Certified coaches" },
  { to: 20, suffix: "+", label: "Weekly classes" },
  { to: 5, suffix: "+", label: "Class styles" },
  { to: 100, suffix: "%", label: "Beginner friendly" },
];

// Ek hi clock se chalta hai (waqt % cycle), isliye loop kabhi atakta ya band nahi hota:
// 0 se ginti -> thora ruk kar -> wapas 0 -> dobara, hamesha
function CountUp({ to, suffix = "", duration = 1800, hold = 700 }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    const lead = 300; // shuru mein 0 par chhota sa waqt
    const cycle = lead + duration + hold;
    const t0 = performance.now();
    let raf;
    const tick = (now) => {
      const t = (now - t0) % cycle;
      const p = Math.min(Math.max((t - lead) / duration, 0), 1);
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, hold]);

  return <span>{val}{suffix}</span>;
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveSlide((c) => (c + 1) % heroSlides.length), 5500);
    return () => clearInterval(timer);
  }, []);

  const s = heroSlides[activeSlide];

  return (
    <main className="home-page">
      {/* HERO */}
      <section className="hero" aria-label="Welcome to Lumora">
        {heroSlides.map((slide, i) => (
          <div key={slide.image} className={`hero-slide ${activeSlide === i ? "active" : ""}`} style={{ backgroundImage: `url("${slide.image}")` }} aria-hidden={activeSlide !== i} />
        ))}
        <div className="hero-overlay" />
        <div className="hero-content">
          <AnimatePresence mode="wait">
            <motion.div key={activeSlide} className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.65 }}>
              <div className="eyebrow"><span />{s.eyebrow}</div>
              <h1>{s.first}<br /><span>{s.highlight}</span><br />{s.last}</h1>
              <div className="hero-bottom">
                <p>{s.description}</p>
                <Link to="/classes" className="gold-button">EXPLORE CLASSES <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="hero-side-text">EST. 2026 — WELLNESS REDEFINED</div>
        <Link to="/#about" className="scroll-indicator"><ArrowDown size={18} aria-hidden="true" /><span>SCROLL TO EXPLORE</span></Link>
        <div className="hero-counter">0{activeSlide + 1} <span>/ 0{heroSlides.length}</span></div>
        <div className="hero-dots" aria-label="Choose hero slide">
          {heroSlides.map((slide, i) => (
            <button key={slide.image} type="button" className={activeSlide === i ? "active" : ""} onClick={() => setActiveSlide(i)} aria-label={`Show slide ${i + 1}`} aria-pressed={activeSlide === i} />
          ))}
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="highlights-strip">
        {[["MINDFUL MOVEMENT", "Move with intention"], ["EXPERT GUIDANCE", "Support at every step"], ["YOUR WELLNESS", "A lifestyle, not a trend"]].map(([t, d], i) => (
          <div className="highlight-item" key={t}>
            <span className="highlight-number">0{i + 1}</span>
            <div><strong>{t}</strong><small>{d}</small></div>
          </div>
        ))}
      </section>

      {/* WHY CHOOSE US */}
      <section className="why section-padding" id="about">
        <motion.div className="why-head" {...reveal}>
          <span className="section-label">WHY LUMORA</span>
          <h2>Wellness that goes <em>beyond a workout.</em></h2>
          <p>Lumora brings movement, strength and mindful wellness together in one welcoming studio, with coaches who plan your progress with you.</p>
        </motion.div>

        <div className="why-split">
          <motion.div className="why-media" {...reveal}>
            <div className="why-main-wrap"><img className="why-main" src={img("photo-1593811167562-9cef47bfc4d7", 1200)} alt="Members training together in the studio" loading="lazy" decoding="async" /></div>
            <img className="why-sub" src={img("photo-1544367567-0f2fcb009e0b", 700)} alt="Mindful movement session" loading="lazy" decoding="async" />
            <span className="why-badge"><Sparkles size={15} aria-hidden="true" /> Est. 2026</span>
          </motion.div>

          <motion.div className="why-text" {...reveal}>
            <span className="gold-line" />
            <h3>A better you begins with <em>the right environment.</em></h3>
            <p>From thoughtfully designed classes to personalized guidance and a supportive community, every detail at Lumora is built to help you feel stronger, healthier and more confident.</p>
            <ul className="why-points">
              {whyPoints.map((pt) => (
                <li key={pt}><Check size={18} aria-hidden="true" />{pt}</li>
              ))}
            </ul>
            <div className="why-actions">
              <Link to="/contact" className="gold-button">BOOK A FREE CONSULTATION <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link to="/trainers" className="text-link">MEET OUR TRAINERS <MoveRight size={18} aria-hidden="true" /></Link>
            </div>
          </motion.div>
        </div>

        <div className="why-pillars">
          {pillars.map((p, i) => (
            <motion.article className="why-pillar" key={p.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.12 }}>
              <span className="why-icon">{p.icon}</span>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* STATS: full width band */}
      <section className="why-stats-band" aria-label="Lumora in numbers">
        <motion.div className="why-stats" {...reveal}>
          {whyStats.map((st) => (
            <div key={st.label}><strong><CountUp to={st.to} suffix={st.suffix} /></strong><span className="why-stat-label">{st.label}</span></div>
          ))}
        </motion.div>
      </section>

      {/* CLASSES */}
      <section className="classes-section section-padding">
        <div className="section-heading">
          <div>
            <span className="section-label">01 — FIND YOUR FLOW</span>
            <h2>EXPLORE OUR <span>CLASSES.</span></h2>
          </div>
          <Link to="/classes" className="text-link">VIEW ALL CLASSES <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="class-grid">
          {classes.map((item, i) => (
            <motion.article className="class-card" key={item.number} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} transition={{ delay: i * 0.15 }}>
              <div className="class-image">
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                <span className="class-number">{item.number}</span>
                <span className="class-duration">{item.time}</span>
              </div>
              <div className="class-details">
                <div className="class-title"><h3>{item.name}</h3>{item.icon}</div>
                <p>{item.description}</p>
                <Link to="/membership">BOOK THIS CLASS <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section className="membership-section">
        <div className="membership-container">
          <motion.div className="membership-heading" {...reveal}>
            <span className="section-label">02 — MEMBERSHIP & WELLNESS</span>
            <h2>INVEST IN <em>YOURSELF.</em><br />FIND YOUR <em>RHYTHM.</em></h2>
            <p>Make wellness a part of your lifestyle. Choose a membership that supports your goals and fits your fitness journey.</p>
          </motion.div>
          <div className="membership-grid">
            {plans.map((p, i) => (
              <motion.article key={p.name} className={`membership-card ${p.featured ? "membership-featured" : ""}`} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                {p.featured && <span className="membership-popular">MOST POPULAR</span>}
                <span className="membership-number">{p.tag}</span>
                <div className="membership-icon">{p.icon}</div>
                <h3>{p.name}</h3>
                <p className="membership-tagline">{p.tagline}</p>
                <div className="membership-price"><strong>{p.price}</strong><span>{p.unit}</span></div>
                <div className="membership-divider" />
                <span className="membership-includes">MEMBERSHIP INCLUDES</span>
                <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <Link to="/contact" className="membership-button">{p.cta} <ArrowUpRight size={18} /></Link>
              </motion.article>
            ))}
          </div>
          <div className="membership-note">
            <span>YOUR GOALS. YOUR ROUTINE. YOUR MEMBERSHIP.</span>
            <Link to="/membership">EXPLORE MEMBERSHIP DETAILS <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      {/* TRAINERS */}
      <section className="classes-section section-padding">
        <div className="section-heading">
          <div>
            <span className="section-label">03 — YOUR COACHES</span>
            <h2>MEET THE <span>TRAINERS.</span></h2>
          </div>
          <Link to="/trainers" className="text-link">ALL TRAINERS <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="class-grid">
          {trainers.map((t, i) => (
            <motion.article className="class-card" key={t.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} transition={{ delay: i * 0.15 }}>
              <div className="class-image">
                <img src={t.image} alt={`${t.name}, ${t.role.toLowerCase()} trainer`} loading="lazy" decoding="async" />
                <span className="class-duration">{t.role}</span>
              </div>
              <div className="class-details">
                <div className="class-title"><h3>{t.name}</h3></div>
                <p>{t.bio}</p>
                <Link to="/contact">BOOK A SESSION <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* MEMBER FEEDBACK: moving rows */}
      <section className="feedback" aria-labelledby="fb-title">
        <motion.div className="fb-head" {...reveal}>
          <span className="section-label">04 — MEMBER FEEDBACK</span>
          <h2 id="fb-title">Loved by our <em>members.</em></h2>
          <p className="fb-summary">
            <span className="fb-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((n) => <Star key={n} size={20} fill="currentColor" />)}</span>
            <strong>5.0</strong> average rating from our members
          </p>
        </motion.div>
        <FeedbackRow items={stories} />
        <FeedbackRow items={[...stories].reverse()} reverse />
      </section>

      {/* FAQ */}
      <section className="faq section-padding">
        <motion.div className="stories-heading" {...reveal}>
          <span className="section-label">05 — GOOD TO KNOW</span>
          <h2>COMMON <em>QUESTIONS.</em></h2>
        </motion.div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className={`faq-item ${openFaq === i ? "is-open" : ""}`} key={f.q}>
              <button type="button" className="faq-q" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {f.q}<Plus size={20} aria-hidden="true" />
              </button>
              {openFaq === i && <p className="faq-a">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience">
        <div className="experience-image" />
        <div className="experience-overlay" />
        <motion.div className="experience-content" {...reveal}>
          <span className="section-label">THE LUMORA EXPERIENCE</span>
          <h2>FIND YOUR<br /><em>INNER POWER.</em></h2>
          <p>Step into a space where every movement has meaning. Discover a more intentional approach to wellness and make time for yourself.</p>
          <Link to="/membership" className="gold-button">JOIN THE COMMUNITY <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta section-padding">
        <motion.div {...reveal}>
          <span className="section-label">YOUR NEXT CHAPTER</span>
          <h2>YOUR JOURNEY<br /><span>STARTS HERE.</span></h2>
          <p>Make space for yourself. Make time for wellness.</p>
          <Link to="/contact" className="gold-button">BOOK YOUR FIRST SESSION <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </motion.div>
      </section>
    </main>
  );
}