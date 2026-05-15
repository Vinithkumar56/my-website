import { useState, useEffect } from "react";

const VKIcon = () => (
  <svg width="28" height="24" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 2L10 14L2 22" stroke="#E8192C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 2L16 14L8 22" stroke="#E8192C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const navLinks = ["Home", "Services", "Portfolio", "Contact"];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0f0f0f;
          --bg-glass: rgba(15, 15, 15, 0.92);
          --red: #E8192C;
          --red-glow: rgba(232, 25, 44, 0.35);
          --white: #f5f5f5;
          --muted: rgba(245, 245, 245, 0.45);
          --border: rgba(255,255,255,0.07);
          --nav-height: 64px;
        }

        body {
          background: var(--bg);
          font-family: 'Outfit', sans-serif;
          color: var(--white);
          min-height: 2vh;
        }

        /* ── NAVBAR ── */
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          height: var(--nav-height);
          display: flex;
          align-items: center;
          padding: 0 2rem;
          background: var(--bg);
          border-bottom: 1px solid var(--border);
          transition: background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
            box-shadow:
        0 2px  4px rgba(200,0,0,.3),
        0 8px 16px rgba(200,0,0,.25),
        0 20px 40px rgba(200,0,0,.2);
        }

        .navbar.scrolled {
          background: var(--bg-glass);
          backdrop-filter: blur(18px) saturate(1.4);
          -webkit-backdrop-filter: blur(18px) saturate(1.4);
          box-shadow: 0 1px 40px rgba(0,0,0,0.6);
          border-color: rgba(232, 25, 44, 0.15);
        }

        /* ── INNER ── */
        .nav-inner {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        
        }

        /* ── LOGO ── */
        .logo {
          display: flex;
          align-items: center;
          gap: 1px;
          cursor: pointer;
          text-decoration: none;
          user-select: none;
        }

        .logo-text {
          // font-family: 'Bebas Neue', sans-serif;
          font-size: 1.50rem;
          letter-spacing: 0.10em;
          color: var(--white);
          line-height: 1;
          font-family: Verdana, Geneva, Tahoma, sans-serif;

        }

        .logo-text span {
          color: var(--red);
        }

        /* ── DESKTOP LINKS ── */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          list-style: none;
        }

        .nav-links li a {
          position: relative;
          display: inline-block;
          padding: 0.4rem 1rem;
          font-family: 'Outfit', sans-serif;
          font-size: 0.99rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          color: var(--muted);
          text-decoration: none;
          border-radius: 6px;
          transition: color 0.2s ease;
          cursor: pointer;
        }

        .nav-links li a::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 50%; right: 50%;
          height: 2px;
          background: var(--red);
          border-radius: 2px;
          transition: left 0.25s ease, right 0.25s ease, box-shadow 0.25s ease;
        }

        .nav-links li a:hover,
        .nav-links li a.active {
          color: var(--white);
        }

        .nav-links li a:hover::after,
        .nav-links li a.active::after {
          left: 1rem;
          right: 1rem;
          box-shadow: 0 0 8px var(--red-glow);
        }

        .nav-links li a.active {
          background: rgba(232, 25, 44, 0.08);
        }

        /* ── CTA ── */
        .nav-cta {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .btn-cta {
          font-family: 'Outfit', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--white);
          background: var(--red);
          border: none;
          padding: 0.5rem 1.25rem;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease;
        }

        .btn-cta:hover {
          background: #c8152a;
          box-shadow: 0 0 18px var(--red-glow);
          transform: translateY(-1px);
        }

        /* ── HAMBURGER ── */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 6px;
          border: none;
          background: transparent;
          z-index: 1100;
        }

        .hamburger span {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--white);
          border-radius: 2px;
          transition: transform 0.3s ease, opacity 0.3s ease, width 0.3s ease;
          transform-origin: left center;
        }

        .hamburger.open span:nth-child(1) {
          transform: rotate(45deg) translate(1px, -1px);
        }
        .hamburger.open span:nth-child(2) {
          opacity: 0;
          width: 0;
        }
        .hamburger.open span:nth-child(3) {
          transform: rotate(-45deg) translate(1px, 1px);
        }

        /* ── MOBILE DRAWER ── */
        .mobile-drawer {
          position: fixed;
          top: var(--nav-height);
          left: 0; right: 0;
          background: var(--bg);
          border-bottom: 1px solid var(--border);
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease;
          opacity: 0;
          z-index: 999;
        }

        .mobile-drawer.open {
          max-height: 360px;
          opacity: 1;
        }

        .mobile-links {
          list-style: none;
          padding: 1rem 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .mobile-links li a {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          font-weight: 500;
          letter-spacing: 0.03em;
          color: var(--muted);
          text-decoration: none;
          border-radius: 8px;
          border-left: 2px solid transparent;
          transition: color 0.2s, background 0.2s, border-color 0.2s;
          cursor: pointer;
        }

        .mobile-links li a:hover,
        .mobile-links li a.active {
          color: var(--white);
          background: rgba(232, 25, 44, 0.08);
          border-color: var(--red);
        }

        .mobile-cta {
          padding: 0 2rem 1.5rem;
        }

        .mobile-cta .btn-cta {
          width: 100%;
          padding: 0.75rem;
          font-size: 0.88rem;
        }

        /* ── DEMO PAGE ── */
        .demo-page {
          padding-top: calc(var(--nav-height) + 4rem);
          text-align: center;
          padding-bottom: 4rem;
        }

        .demo-hero {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3rem, 10vw, 7rem);
          letter-spacing: 0.04em;
          line-height: 1;
          color: var(--white);
        }

        .demo-hero span { color: var(--red); }

        .demo-sub {
          font-size: 1rem;
          color: var(--muted);
          margin-top: 1rem;
          font-weight: 300;
          letter-spacing: 0.05em;
        }

        .demo-divider {
          width: 60px;
          height: 2px;
          background: var(--red);
          margin: 2rem auto;
          border-radius: 2px;
          box-shadow: 0 0 12px var(--red-glow);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 768px) {
          .nav-links, .nav-cta { display: none; }
          .hamburger { display: flex; }
          .navbar { padding: 0 1.25rem; }
        }

        @media (min-width: 769px) {
          .mobile-drawer { display: none; }

        }
      `}</style>

      {/* NAVBAR */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          {/* Logo */}
          <a className="logo" onClick={() => setActive("Home")}>
            <VKIcon />
            <span className="logo-text">VK <span>Logo</span> Studio</span>
          </a>

          {/* Desktop links */}
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  className={active === link ? "active" : ""}
                  onClick={() => setActive(link)}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="nav-cta">
            <button className="btn-cta">menu</button>
          </div>

          {/* Hamburger */}
          <button
            className={`hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`mobile-drawer${menuOpen ? " open" : ""}`}>
        <ul className="mobile-links">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                className={active === link ? "active" : ""}
                onClick={() => { setActive(link); setMenuOpen(false); }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-cta">
          <button className="btn-cta" onClick={() => setMenuOpen(false)}>Get a Quote</button>
        </div>
      </div>

      {/* Demo page content */}
      <div className="demo-page">
        <div className="demo-hero">VK <span>Logo</span><br />Studio</div>
        <div className="demo-divider" />
        
      </div>
    </>
  );
}