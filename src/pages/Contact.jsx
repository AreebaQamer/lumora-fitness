
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import "../styles/contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
    membership: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend validation complete.
    // Backend/email integration will be added separately.
    setSubmitted(true);
  };

  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-overlay" />

        <motion.div
          className="contact-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">
            <Sparkles size={14} /> LET'S BEGIN YOUR JOURNEY
          </span>

          <h1>
            MAKE TIME
            <br />
            <em>FOR YOURSELF.</em>
          </h1>

          <p>
            Your wellness journey starts with one conversation.
            Tell us what you're looking for and let's find the
            right path together.
          </p>
        </motion.div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-main">

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            We'd love to
            <br />
            <em>hear from you.</em>
          </h2>

          <p className="contact-intro">
            Whether you're new to fitness or ready to take
            your training further, we're here to help you
            make the right choice.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <span className="contact-info-icon">
                <Mail size={21} />
              </span>
              <div>
                <small>EMAIL US</small>
                <strong>Contact our studio</strong>
                <p>Send us your questions and enquiries.</p>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="contact-info-icon">
                <Phone size={21} />
              </span>
              <div>
                <small>CALL US</small>
                <strong>Speak with our team</strong>
                <p>Get guidance on classes and memberships.</p>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="contact-info-icon">
                <MapPin size={21} />
              </span>
              <div>
                <small>VISIT OUR STUDIO</small>
                <strong>Find your wellness space</strong>
                <p>Studio address will be added here.</p>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="contact-info-icon">
                <Clock size={21} />
              </span>
              <div>
                <small>STUDIO HOURS</small>
                <strong>Plan your visit</strong>
                <p>Contact us for current class timings.</p>
              </div>
            </div>
          </div>

          <div className="contact-side-note">
            <span>YOUR WELLNESS MATTERS.</span>
            <p>
              Move better. Feel stronger. Live brighter.
            </p>
          </div>
        </motion.div>

        {/* CONTACT FORM */}
        <motion.div
          className="contact-form-wrap"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-form-heading">
            <span className="section-label">YOUR NEXT CHAPTER</span>
            <h3>Let's talk about your goals.</h3>
            <p>
              Fill in the details below and tell us how we can help.
            </p>
          </div>

          {submitted ? (
            <div className="contact-success">
              <CheckCircle2 size={48} />
              <h3>Thank you!</h3>
              <p>
                Your form has been completed. Email or backend
                integration is still needed to deliver your enquiry
                to the studio.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
              >
                SUBMIT ANOTHER ENQUIRY
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">FULL NAME *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">EMAIL ADDRESS *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">PHONE NUMBER *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+92 3XX XXXXXXX"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="program">INTERESTED IN *</label>
                  <select
                    id="program"
                    name="program"
                    value={form.program}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a class</option>
                    <option value="Power Yoga">Power Yoga</option>
                    <option value="Strength">Strength Training</option>
                    <option value="Pilates">Pilates</option>
                    <option value="Personal Training">Personal Training</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="membership">MEMBERSHIP INTEREST</label>
                <select
                  id="membership"
                  name="membership"
                  value={form.membership}
                  onChange={handleChange}
                >
                  <option value="">Choose your preference</option>
                  <option value="Essential">Essential</option>
                  <option value="Unlimited">Unlimited</option>
                  <option value="Personal Training">Personal Training</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">TELL US ABOUT YOUR GOALS *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us what you want to achieve..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                SEND YOUR ENQUIRY
                <ArrowUpRight size={19} />
              </button>

              <p className="form-privacy">
                Your information will only be used to respond
                to your enquiry.
              </p>
            </form>
          )}
        </motion.div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="contact-bottom">
        <span className="section-label">A LITTLE TIME FOR YOU</span>
        <h2>
          YOUR JOURNEY
          <br />
          <em>STARTS HERE.</em>
        </h2>
        <p>Make space for yourself. We'll help you take the first step.</p>
      </section>

    </main>
  );
}
