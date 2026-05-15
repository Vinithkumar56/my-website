import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --red: #c8102e;
    --red-dark: #a00d24;
    --red-glow: rgba(200, 16, 46, 0.35);
    --bg: #111213;
    --surface: #1a1b1e;
    --text: #f0f0f0;
    --muted: #9a9a9a;
    --border: rgba(255,255,255,0.07);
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
    position: relative;
    z-index: 10;
    border-bottom: 1px solid var(--border);
    background: rgba(17,18,19,0.92);
    backdrop-filter: blur(12px);
  }

  .nav-logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.6rem;
    letter-spacing: 0.08em;
    color: var(--text);
  }
  .nav-logo span { color: var(--red); }

  .nav-links {
    display: flex;
    gap: 2.2rem;
    list-style: none;
  }
  .nav-links a {
    color: var(--muted);
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--text); }

  .nav-cta {
    background: var(--red);
    color: #fff;
    border: none;
    padding: 0.55rem 1.4rem;
    font-family: 'Rajdhani', sans-serif;
    font-weight: 700;
    font-size: 0.9rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
    transition: background 0.2s;
  }
  .nav-cta:hover { background: var(--red-dark); }

  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
  }
  .hamburger span {
    display: block;
    width: 24px;
    height: 2px;
    background: var(--text);
    transition: all 0.3s;
  }
  .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .hamburger.open span:nth-child(2) { opacity: 0; }
  .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  .mobile-menu {
    display: none;
    flex-direction: column;
    gap: 0;
    background: rgba(17,18,19,0.98);
    border-bottom: 1px solid var(--border);
    overflow: hidden;
    max-height: 0;
    transition: max-height 0.35s ease;
  }
  .mobile-menu.open { max-height: 300px; }
  .mobile-menu a {
    color: var(--muted);
    text-decoration: none;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid var(--border);
    transition: color 0.2s, background 0.2s;
  }
  .mobile-menu a:hover { color: var(--text); background: var(--surface); }

  /* HERO */
  .hero {
    position: relative;
    min-height: calc(100vh - 64px);
    display: flex;
    align-items: center;
    padding: clamp(3rem, 8vh, 6rem) clamp(1.5rem, 5vw, 4rem);
    overflow: hidden;
  }

  /* Diagonal background geometry */
  .hero-bg {
    position: absolute;
    inset: 0;
    background: 
      linear-gradient(135deg, #0e0f10 0%, #161819 40%, #1c1d20 60%, #111213 100%);
    z-index: 0;
  }

  .hero-bg::before {
    content: '';
    position: absolute;
    top: -10%;
    right: -5%;
    width: 65%;
    height: 130%;
    background: 
      repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 18px,
        rgba(255,255,255,0.018) 18px,
        rgba(255,255,255,0.018) 19px
      );
    clip-path: polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%);
  }

  .hero-bg::after {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 60%;
    height: 100%;
    background: linear-gradient(135deg, transparent 30%, rgba(20,21,23,0.95) 100%);
  }

  /* Red diagonal slashes */
  .slash {
    position: absolute;
    z-index: 1;
  }
  .slash-1 {
    right: 8%;
    top: 10%;
    width: 8px;
    height: 55%;
    background: linear-gradient(180deg, transparent, var(--red) 30%, var(--red) 70%, transparent);
    transform: rotate(-35deg);
    transform-origin: top center;
    box-shadow: 0 0 24px var(--red-glow), 0 0 60px var(--red-glow);
  }
  .slash-2 {
    right: 14%;
    top: 25%;
    width: 4px;
    height: 35%;
    background: linear-gradient(180deg, transparent, var(--red) 40%, var(--red) 60%, transparent);
    transform: rotate(-35deg);
    transform-origin: top center;
    opacity: 0.55;
    box-shadow: 0 0 12px var(--red-glow);
  }
  .slash-3 {
    right: 20%;
    bottom: 5%;
    width: 3px;
    height: 25%;
    background: linear-gradient(180deg, transparent, rgba(200,16,46,0.4) 50%, transparent);
    transform: rotate(-35deg);
    transform-origin: top center;
  }

  /* Decorative corner accent */
  .corner-accent {
    position: absolute;
    top: 0; right: 0;
    width: 200px;
    height: 200px;
    border-top: 2px solid var(--red);
    border-right: 2px solid var(--red);
    opacity: 0.4;
    z-index: 1;
  }

  /* Content */
  .hero-content {
    position: relative;
    z-index: 2;
    max-width: 700px;
    animation: fadeUp 0.8s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    color: var(--red);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-bottom: 1.2rem;
    animation: fadeUp 0.8s 0.1s ease both;
  }
  .eyebrow::before {
    content: '';
    display: block;
    width: 28px;
    height: 2px;
    background: var(--red);
  }

  .hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3rem, 3vw, 5.8rem);
    line-height: 1.0;
    letter-spacing: 0.02em;
    color: var(--text);
    margin-bottom: 1.5rem;
    animation: fadeUp 0.8s 0.2s ease both;
  }
  .hero-title .accent { color: var(--red); }

  .divider {
    width: 60px;
    height: 3px;
    background: linear-gradient(90deg, var(--red), transparent);
    margin-bottom: 1.5rem;
    animation: fadeUp 0.8s 0.3s ease both;
  }

  .hero-sub {
    font-size: clamp(1rem, 2.2vw, 1.2rem);
    color: var(--muted);
    font-weight: 400;
    line-height: 1.65;
    max-width: 480px;
    margin-bottom: 2.8rem;
    animation: fadeUp 0.8s 0.4s ease both;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    animation: fadeUp 0.8s 0.5s ease both;
  }

  .btn-primary {
    background: var(--red);
    color: #fff;
    border: none;
    padding: 0.9rem 2.2rem;
    font-family: 'Rajdhani', sans-serif;
    font-weight: 700;
    font-size: 1rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
    box-shadow: 0 4px 24px var(--red-glow);
    position: relative;
    overflow: hidden;
  }
  .btn-primary::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent 40%, rgba(255,255,255,0.12) 100%);
  }
  .btn-primary:hover {
    background: var(--red-dark);
    transform: translateY(-2px);
    box-shadow: 0 8px 32px var(--red-glow);
  }
  .btn-primary:active { transform: translateY(0); }

  .btn-secondary {
    background: transparent;
    color: var(--text);
    border: 1px solid rgba(255,255,255,0.25);
    padding: 0.9rem 2.2rem;
    font-family: 'Rajdhani', sans-serif;
    font-weight: 600;
    font-size: 1rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
    transition: border-color 0.2s, color 0.2s, background 0.2s, transform 0.15s;
  }
  .btn-secondary:hover {
    border-color: var(--red);
    color: var(--red);
    background: rgba(200,16,46,0.07);
    transform: translateY(-2px);
  }

  /* Stats bar */
  .stats-bar {
    position: relative;
    z-index: 2;
    display: flex;
    gap: clamp(1.5rem, 4vw, 4rem);
    padding: 1.8rem clamp(1.5rem, 5vw, 4rem);
    border-top: 1px solid var(--border);
    background: rgba(255,255,255,0.02);
    animation: fadeUp 0.8s 0.6s ease both;
    flex-wrap: wrap;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }
  .stat-number {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(1.8rem, 3.5vw, 2.4rem);
    color: var(--text);
    letter-spacing: 0.04em;
    line-height: 1;
  }
  .stat-number span { color: var(--red); }
  .stat-label {
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* SERVICES SECTION */
  .services {
    padding: clamp(3rem, 7vh, 5rem) clamp(1.5rem, 5vw, 4rem);
    background: var(--surface);
    border-top: 1px solid var(--border);
  }

  .section-header {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    margin-bottom: 3rem;
  }
  .section-tag {
    color: var(--red);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .section-tag::before {
    content: '';
    display: block;
    width: 20px;
    height: 2px;
    background: var(--red);
  }
  .section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2rem, 4.5vw, 3.2rem);
    letter-spacing: 0.04em;
    color: var(--text);
    line-height: 1;
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5px;
  }

  .card {
    background: var(--bg);
    padding: 2rem 1.8rem;
    border: 1px solid var(--border);
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s, transform 0.2s;
    cursor: default;
      box-shadow:
        0 0 0 3px var(--red-core),
        0 0 0 7px rgba(224,0,0,.25),
        0 0 24px 4px rgba(224,0,0,.4);
  }
  .card::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 3px;
    height: 0;
    background: var(--red);
    transition: height 0.3s ease;
  }
  .card:hover::before { height: 100%; }
  .card:hover {
    border-color: rgba(200,16,46,0.3);
    transform: translateY(-4px);
    // box-shadow: 0 0 30px 8px rgba(206, 17, 17, 0.55); 
    // box-shadow:
    //     0 0 12px 3px #ff0044,
    //     inset 0 0 12px 3px rgba(255,0,68,.2);
    box-shadow:
        0 0 0 3px var(--red-core),
        0 0 0 7px rgba(224,0,0,.25),
        0 0 24px 4px rgba(224,0,0,.4);
  }

  .card-icon {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(200,16,46,0.12);
    border: 1px solid rgba(200,16,46,0.25);
    margin-bottom: 1.2rem;
    clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%);
    font-size: 1.2rem;
  }
  .card-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.3rem;
    letter-spacing: 0.06em;
    color: var(--text);
    margin-bottom: 0.6rem;
  }
  .card-desc {
    font-size: 0.9rem;
    color: var(--muted);
    line-height: 1.6;
    font-weight: 400;
  }

  /* FOOTER */
  .footer {
    padding: 1.5rem clamp(1.5rem, 5vw, 4rem);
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
  .footer-copy {
    font-size: 0.8rem;
    color: var(--muted);
    letter-spacing: 0.04em;
  }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .nav-links, .nav-cta { display: none; }
    .hamburger { display: flex; }
    .mobile-menu { display: flex; }

    .slash-1 { right: 2%; height: 40%; }
    .slash-2 { display: none; }
    .slash-3 { display: none; }

    .stats-bar { gap: 1.5rem; }
    .cards { grid-template-columns: 1fr; }
  }
`;

const services = [
  { icon: "✦", title: "Logo Design", desc: "Distinctive marks that communicate your brand's essence with precision and style." },
  { icon: "◈", title: "Brand Identity", desc: "Complete visual systems—colors, typography, and guidelines for consistent expression." },
  { icon: "⬡", title: "Business Collateral", desc: "Cards, letterheads, and stationery that make lasting first impressions." },
  { icon: "◆", title: "Digital Assets", desc: "Social media kits, banners, and digital graphics optimized for every platform." },
];

export default function Homepage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = styles;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="page">
      {/* NAV */}
      

      {/* MOBILE MENU */}
     

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="slash slash-1" />
        <div className="slash slash-2" />
        <div className="slash slash-3" />
        <div className="corner-accent" />

        <div className="hero-content">
          <div className="eyebrow">Professional Branding Studio</div>
          <h1 className="hero-title">
            Create a Powerful<br />
            Brand <span className="accent">Identity</span><br />
            with Professional Logos
          </h1>
          <div className="divider" />
          {/* <p className="hero-sub">
            Unique, creative and affordable logo designs for your business. Stand out from the crowd with a brand that speaks volumes.
          </p> */}
          <div className="hero-actions">
            <button className="btn-primary">Order Now</button>
            <button className="btn-secondary">View Portfolio</button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        {[
          { n: "100", unit: "+", label: "Projects Delivered" },
          { n: "98",  unit: "%",  label: "Client Satisfaction" },
          { n: "1",  unit: "+",  label: "Years Experience" },
          { n: "40",  unit: "+",  label: "Industries Served" },
        ].map(s => (
          <div className="stat" key={s.label}>
            <div className="stat-number">{s.n}<span>{s.unit}</span></div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section className="services">
        <div className="section-header">
          <div className="section-tag">What We Offer</div>
          <h2 className="section-title">Our Core Services</h2>
        </div>
        <div className="cards">
          {services.map(s => (
            <div className="card" key={s.title}>
              <div className="card-icon">{s.icon}</div>
              <div className="card-title">{s.title}</div>
              <p className="card-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo"><span></span></div>
        <div className="footer-copy"></div>
      </footer>
    </div>
  );
}