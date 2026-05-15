import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --red: #c8102e;
    --red-dark: #a00d24;
    --red-glow: rgba(200,16,46,0.3);
    --green: #25d366;
    --green-dark: #1da851;
    --bg: #111213;
    --surface: #1a1b1e;
    --card: #f4f4f4;
    --text: #f0f0f0;
    --muted: #9a9a9a;
    --border: rgba(255,255,255,0.07);
    --input-border: #d0d0d0;
  }

  body { background: var(--bg); }

  .page {
    font-family: 'Rajdhani', sans-serif; 
    background: var(--bg);
    min-height: 100vh;
    color: var(--text);
    overflow-x: hidden;
  }

  /* NAV */
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 clamp(1.5rem, 5vw, 4rem);
    height: 64px;
    border-bottom: 1px solid var(--border);
    background: rgba(17,18,19,0.95);
    backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .nav-logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.6rem;
    letter-spacing: 0.08em;
  }
  .nav-logo span { color: var(--red); }
  .nav-links {
    display: flex; gap: 2.2rem; list-style: none;
  }
  .nav-links a {
    color: var(--muted); text-decoration: none;
    font-size: 0.9rem; font-weight: 600;
    letter-spacing: 0.06em; text-transform: uppercase;
    transition: color 0.2s;
  }
  .nav-links a:hover, .nav-links a.active { color: var(--red); }
  .nav-cta {
    background: var(--red); color: #fff; border: none;
    padding: 0.5rem 1.4rem;
    font-family: 'Rajdhani', sans-serif; font-weight: 700;
    font-size: 0.88rem; letter-spacing: 0.08em; text-transform: uppercase;
    cursor: pointer;
    clip-path: polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%);
    transition: background 0.2s;
  }
  .nav-cta:hover { background: var(--red-dark); }

  .hamburger {
    display: none; flex-direction: column; gap: 5px;
    background: none; border: none; cursor: pointer; padding: 4px;
  }
  .hamburger span {
    display: block; width: 24px; height: 2px;
    background: var(--text); transition: all 0.3s;
  }
  .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .hamburger.open span:nth-child(2) { opacity: 0; }
  .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  .mobile-menu {
    display: none; flex-direction: column;
    background: rgba(17,18,19,0.98);
    border-bottom: 1px solid var(--border);
    max-height: 0; overflow: hidden;
    transition: max-height 0.35s ease;
  }
  .mobile-menu.open { max-height: 300px; }
  .mobile-menu a {
    color: var(--muted); text-decoration: none;
    font-size: 1rem; font-weight: 600;
    letter-spacing: 0.06em; text-transform: uppercase;
    padding: 1rem 1.5rem; border-bottom: 1px solid var(--border);
    transition: color 0.2s, background 0.2s;
  }
  .mobile-menu a:hover { color: var(--text); background: var(--surface); }

  /* CONTACT SECTION */
  .contact-section {
    position: relative;
    padding: clamp(3rem, 8vh, 5.5rem) clamp(1.5rem, 5vw, 4rem);
    min-height: calc(100vh - 64px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
  }

  /* Background texture */
  .contact-section::before {
    content: '';
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 80% 60% at 50% 50%, rgba(200,16,46,0.04) 0%, transparent 70%),
      repeating-linear-gradient(
        -45deg,
        transparent, transparent 28px,
        rgba(255,255,255,0.012) 28px, rgba(255,255,255,0.012) 29px
      );
    pointer-events: none;
    z-index: 0;
  }

  /* Section heading */
  .section-heading {
    position: relative; z-index: 1;
    text-align: center;
    margin-bottom: clamp(2rem, 5vh, 3.5rem);
    animation: fadeUp 0.7s ease both;
  }
  .heading-rule {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.2rem;
  }
  .heading-rule::before,
  .heading-rule::after {
    content: '';
    flex: 1;
    max-width: 120px;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25));
  }
  .heading-rule::after {
    background: linear-gradient(90deg, rgba(255,255,255,0.25), transparent);
  }
  .section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2rem, 5vw, 3rem);
    letter-spacing: 0.06em;
    color: var(--text);
    line-height: 1;
  }

  /* Grid layout */
  .contact-grid {
    position: relative; z-index: 1;
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: clamp(2rem, 4vw, 4rem);
    align-items: start;
    max-width: 920px;
    margin: 0 auto;
    animation: fadeUp 0.7s 0.15s ease both;
  }

  /* Left info */
  .contact-info {
    display: flex;
    flex-direction: column;
    gap: 1.8rem;
  }

  .info-tagline {
    font-size: clamp(1.05rem, 2.5vw, 1.25rem);
    font-weight: 600;
    color: var(--text);
    line-height: 1.5;
  }

  .info-divider {
    width: 100%;
    height: 1px;
    background: var(--border);
  }

  .contact-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    transition: transform 0.2s;
    cursor: default;
  }
  .contact-item:hover { transform: translateX(4px); }

  .contact-icon {
    width: 44px; height: 44px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.15rem;
    flex-shrink: 0;
  }
  .icon-phone {
    background: linear-gradient(135deg, #2ecc71, #27ae60);
    box-shadow: 0 4px 16px rgba(46,204,113,0.3);
  }
  .icon-email {
    background: linear-gradient(135deg, #e74c3c, #c0392b);
    box-shadow: 0 4px 16px rgba(231,76,60,0.3);
  }

  .contact-detail {
    display: flex; flex-direction: column; gap: 0.15rem;
  }
  .contact-label {
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
    font-weight: 600;
  }
  .contact-value {
    font-size: clamp(0.95rem, 2vw, 1.05rem);
    font-weight: 600;
    color: var(--text);
    letter-spacing: 0.02em;
  }

  /* Right form card */
  .form-card {
    background: var(--card);
    border-radius: 4px;
    padding: clamp(1.5rem, 3vw, 2.2rem);
    box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04);
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .form-input,
  .form-textarea {
    width: 100%;
    border: 2px solid var(--input-border);
    border-radius: 3px;
    padding: 0.85rem 1rem;
    font-family: 'Rajdhani', sans-serif;
    font-size: 0.95rem;
    font-weight: 500;
    color: #0c0c0c;
    background: #fff;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    letter-spacing: 0.02em;
  }
  .form-input::placeholder,
  .form-textarea::placeholder {
    color: #110d0d;
    font-weight: 700;
  }
  .form-input:focus,
  .form-textarea:focus {
    border-color: var(--red);
    box-shadow: 0 0 0 3px rgba(200,16,46,0.1);
  }
  .form-textarea {
    resize: vertical;
    min-height: 110px;
  }

  .btn-send {
    width: 100%;
    background: var(--red);
    color: #fff;
    border: none;
    padding: 0.95rem 1rem;
    font-family: 'Rajdhani', sans-serif;
    font-weight: 700;
    font-size: 1rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    border-radius: 3px;
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
    box-shadow: 0 4px 20px var(--red-glow);
    position: relative;
    overflow: hidden;
  }
  .btn-send::after {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(90deg, transparent 50%, rgba(255,255,255,0.1) 100%);
  }
  .btn-send:hover {
    background: var(--red-dark);
    transform: translateY(-2px);
    box-shadow: 0 8px 28px var(--red-glow);
  }
  .btn-send:active { transform: translateY(0); }
  .btn-send:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  .success-msg {
    text-align: center;
    color: #27ae60;
    font-weight: 700;
    font-size: 0.95rem;
    letter-spacing: 0.04em;
    padding: 0.5rem 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }

  /* WhatsApp bar */
  .whatsapp-bar {
    position: relative; z-index: 1;
    max-width: 920px;
    margin: clamp(1.5rem, 4vh, 2.5rem) auto 0;
    animation: fadeUp 0.7s 0.3s ease both;
  }

  .btn-whatsapp {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.9rem;
    background: linear-gradient(135deg, #05a841, #0bb84a);
    color: #fff;
    border: none;
    padding: 1.1rem 2rem;
    font-family: 'Rajdhani', sans-serif;
    font-weight: 700;
    font-size: clamp(1rem, 2.5vw, 1.15rem);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    border-radius: 4px;
    box-shadow: 0 6px 28px rgba(37,211,102,0.3);
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
    text-decoration: none;
  }
  .btn-whatsapp:hover {
    background: linear-gradient(135deg, #20c05a, #178a44);
    transform: translateY(-2px);
    box-shadow: 0 10px 36px rgba(37,211,102,0.4);
  }
  .btn-whatsapp:active { transform: translateY(0); }

  .wa-icon {
    width: 28px; height: 28px;
    background: rgba(255,255,255,0.2);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem;
    flex-shrink: 0;
  }

  /* FOOTER */
  .footer {
    padding: 1.4rem clamp(1.5rem, 5vw, 4rem);
    border-top: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
  }
  .footer-logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.3rem;
    letter-spacing: 0.08em;
    color: var(--muted);
  }
  .footer-logo span { color: var(--red); }
  .footer-copy { font-size: 0.78rem; color: var(--muted); }

  /* Animation */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Responsive */
  @media (max-width: 720px) {
    .nav-links, .nav-cta { display: none; }
    .hamburger { display: flex; }
    .mobile-menu { display: flex; }

    .contact-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }
`;

export default function Contact() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = styles;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const handleChange = e =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }, 1200);
  };

  return (
    <div className="page">
      {/* NAV */}
      

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {["Services", "Portfolio", "Pricing", "About", "Contact", "Get Quote"].map(l => (
          <a key={l} href="#" onClick={() => setMenuOpen(false)}>{l}</a>
        ))}
      </div>

      {/* CONTACT SECTION */}
      <section className="contact-section">
        {/* Heading */}
        <div className="section-heading">
          <div className="heading-rule">
            <h2 className="section-title">Get In Touch With Us</h2>
          </div>
        </div>

        {/* Grid */}
        <div className="contact-grid">
          {/* Left */}
          <div className="contact-info">
            <p className="info-tagline">Ready to get your logo?<br />Contact us today!</p>
            <div className="info-divider" />
            <div className="contact-item">
              <div className="contact-icon icon-phone">📞</div>
              <div className="contact-detail">
                <span className="contact-label">Call Us</span>
                <span className="contact-value">+91 6374418141</span>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon icon-email">✉️</div>
              <div className="contact-detail">
                <span className="contact-label">Email Us</span>
                <span className="contact-value">vinith4104@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="form-card">
            <input
              className="form-input"
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              className="form-input"
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />
            <textarea
              className="form-textarea"
              name="message"
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
            />
            {sent ? (
              <div className="success-msg">✅ Message sent! We'll be in touch soon.</div>
            ) : (
              <button
                className="btn-send"
                onClick={handleSubmit}
                disabled={sending || !form.name || !form.email || !form.message}
              >
                {sending ? "Sending…" : "Send Message"}
              </button>
            )}
          </div>
        </div>

        {/* WhatsApp */}
        <div className="whatsapp-bar">
          <a
            className="btn-whatsapp"
            href="https://wa.me/916374418141"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="wa-icon">💬</span>
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo"><span></span></div>
        <div className="footer-copy">© vinithkumar Logo Studio. All rights reserved.</div>
      </footer>
    </div>
  );
}