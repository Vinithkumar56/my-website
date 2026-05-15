import { useState } from "react";

const logos = [
  { id: 1, name: "Falcon Tech", category: "Technology", bg: "linear-gradient(135deg, #8B0000 0%, #1a1a2e 100%)", icon: "🦅", accent: "#FF6B35", tag: "Branding" },
  { id: 2, name: "GreenLeaf Spa", category: "Wellness", bg: "linear-gradient(135deg, #1a4a1a 0%, #2d5a27 100%)", icon: "🍃", accent: "#7ED957", tag: "Identity" },
  { id: 3, name: "Knight Shield", category: "Security", bg: "linear-gradient(135deg, #f0f0f0 0%, #d8d8d8 100%)", icon: "🛡️", accent: "#1a1a1a", tag: "Logo", light: true },
  { id: 4, name: "Wave Media", category: "Broadcasting", bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", icon: "⚔️", accent: "#E63946", tag: "Branding" },
  { id: 5, name: "Wave Media", category: "Digital", bg: "linear-gradient(135deg, #0d1b2a 0%, #1b4f72 100%)", icon: "🌊", accent: "#48CAE4", tag: "Identity" },
  { id: 6, name: "Paws & Co.", category: "Pet Care", bg: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)", icon: "🐾", accent: "#F4A261", tag: "Logo" },
  { id: 7, name: "Neon Gamer", category: "Gaming", bg: "linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 100%)", icon: "🎮", accent: "#00FF87", tag: "Branding" },
  { id: 8, name: "Royal Bistro", category: "Restaurant", bg: "linear-gradient(135deg, #1a0a00 0%, #2d1a00 100%)", icon: "👑", accent: "#FFD700", tag: "Identity" },
  { id: 9, name: "Royal Bistro", category: "Fine Dining", bg: "linear-gradient(135deg, #1a0a00 0%, #0d0d0d 100%)", icon: "🍽️", accent: "#C9A84C", tag: "Logo" },
  { id: 10, name: "EcoHome", category: "Real Estate", bg: "linear-gradient(135deg, #1a3a1a 0%, #2d5a1a 100%)", icon: "🏡", accent: "#90EE90", tag: "Branding" },
  { id: 11, name: "Sunrise Catering", category: "Food & Events", bg: "linear-gradient(135deg, #1a0a00 0%, #3d1a00 100%)", icon: "🌅", accent: "#FF8C00", tag: "Identity" },
  { id: 12, name: "Tow! Design", category: "Creative Studio", bg: "linear-gradient(135deg, #1a0500 0%, #2d0d00 100%)", icon: "🌀", accent: "#FF6347", tag: "Logo" },
];

const filters = ["All", "Branding", "Identity", "Logo"];

export default function Recentlogo() {
  const [active, setActive] = useState("All");
  const [hovered, setHovered] = useState(null);

  const filtered = active === "All" ? logos : logos.filter((l) => l.tag === active);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080808; }

        .page {
        //   min-height: 50vh;
          background: #080808;
          color: #f0ece4;
          font-family: 'DM Sans', sans-serif;
          padding-bottom: 5px;
        
        }

        /* HERO */
        .hero {
          position: relative;
          padding: 72px 24px 52px;
          text-align: center;
          min-height: 5vh;
          overflow: hidden;
        }
        .hero::before {
          content: '';
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 55% 45% at 15% 50%, rgba(255,107,53,.15) 0%, transparent 65%),
            radial-gradient(ellipse 55% 45% at 85% 50%, rgba(255,215,0,.09) 0%, transparent 65%),
            radial-gradient(ellipse 80% 30% at 50% 100%, rgba(255,107,53,.06) 0%, transparent 60%);
          pointer-events: none;
        }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 11px; font-weight: 600; letter-spacing: .22em;
          text-transform: uppercase; color: #FF6B35;
          border: 1px solid rgba(255,107,53,.3);
          padding: 6px 18px; border-radius: 100px; margin-bottom: 24px;
        }
        .hero-dot { width: 6px; height: 6px; border-radius: 50%; background: #FF6B35; animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:.4; transform:scale(.7); } }

        .hero h1 {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(58px, 8vw, 120px);
          line-height: .92; letter-spacing: .01em; color: #f0ece4;
        }
        .hero h1 em { color: #FF6B35; font-style: normal; }
        .hero-sub {
          font-size: clamp(14px, 2.2vw, 16px); font-weight: 300;
          color: rgba(240,236,228,.45); margin-top: 20px;
          max-width: 420px; margin-inline: auto; line-height: 1.7;
        }
        .hero-line { width: 40px; height: 2px; background: #FF6B35; margin: 28px auto 0; }

        /* FILTERS */
        .filters {
          display: flex; gap: 8px; justify-content: center;
          flex-wrap: wrap; padding: 0 20px 44px;
        }
        .filter-btn {
          background: rgba(240,236,228,.05);
          border: 1px solid rgba(240,236,228,.10);
          color: rgba(240,236,228,.55);
          font-family: 'DM Sans', sans-serif;
          font-size: 12px; font-weight: 500; letter-spacing: .08em;
          padding: 8px 22px; border-radius: 100px; cursor: pointer;
          transition: all .2s ease;
        }
        .filter-btn:hover {
          background: rgba(255,107,53,.1);
          border-color: rgba(255,107,53,.35);
          color: #FF6B35;
        }
        .filter-btn.on {
          background: #FF6B35; border-color: #FF6B35;
          color: #080808; font-weight: 600;
        }

        /* GRID */
        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          max-width: 1180px; margin: 0 auto; padding: 0 20px;
        }
        @media (max-width: 900px) { .grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 620px) { .grid { grid-template-columns: repeat(2, 1fr); gap: 10px; } }

        /* CARD */
        .card {
          position: relative; border-radius: 16px; overflow: hidden;
          aspect-ratio: 1; cursor: pointer;
          border: 1px solid rgba(255,255,255,.07);
          transition: transform .28s cubic-bezier(.34,1.56,.64,1), box-shadow .28s ease;
        }
        .card:hover {
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 28px 60px rgba(0,0,0,.65);
        }
        .card-bg { position: absolute; inset: 0; transition: transform .36s ease; }
        .card:hover .card-bg { transform: scale(1.08); }

        .card-body {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 6px; padding: 16px;
        }
        .card-icon {
          font-size: clamp(26px, 5vw, 42px); line-height: 1;
          filter: drop-shadow(0 3px 10px rgba(0,0,0,.5));
          transition: transform .28s cubic-bezier(.34,1.56,.64,1);
        }
        .card:hover .card-icon { transform: scale(1.2); }

        .card-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(14px, 3vw, 20px);
          letter-spacing: .04em; text-align: center; line-height: 1.1;
          color: #fff; text-shadow: 0 2px 10px rgba(0,0,0,.5);
        }
        .card-name.light-text { color: #111; text-shadow: none; }
        .card-cat {
          font-size: 9px; font-weight: 500; letter-spacing: .18em;
          text-transform: uppercase; color: rgba(255,255,255,.5);
        }
        .card-cat.light-text { color: rgba(0,0,0,.4); }

        /* HOVER OVERLAY */
        .card-hover {
          position: absolute; inset: 0;
          background: rgba(0,0,0,.75);
          backdrop-filter: blur(5px);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 10px;
          opacity: 0; transition: opacity .2s ease;
        }
        .card:hover .card-hover { opacity: 1; }
        .card-badge {
          font-size: 10px; font-weight: 600; letter-spacing: .15em;
          text-transform: uppercase; padding: 4px 14px;
          border-radius: 100px; border: 1px solid;
        }
        .card-cta {
          font-size: 12px; font-weight: 400; letter-spacing: .06em;
          color: rgba(255,255,255,.65);
        }

        /* STATS */
        .stats {
          max-width: 1180px; margin: 60px auto 0; padding: 0 20px;
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1px; background: rgba(255,255,255,.07);
          border-radius: 20px; overflow: hidden;
          border: 1px solid rgba(255,255,255,.07);
        }
        .stat { background: #0d0d0d; padding: 36px 20px; text-align: center; }
        .stat-n {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(40px, 7vw, 60px);
          color: #FF6B35; line-height: 1;
        }
        .stat-l {
          font-size: 11px; font-weight: 500; letter-spacing: .16em;
          text-transform: uppercase; color: rgba(240,236,228,.35); margin-top: 6px;
        }
        @media (max-width: 480px) {
          .hero { padding: 48px 16px 36px; }
          .stats { grid-template-columns: 1fr; }
          .stat { padding: 26px; }
        }
      `}</style>

      <div className="page">
        {/* HERO */}
        <div className="hero">
          <div className="hero-eyebrow">
            <span className="hero-dot" />
            Design Portfolio
          </div>
          <h1>Our Recent<br /><em>Logo Designs</em></h1>
          {/* <p className="hero-sub">
            Crafting visual identities that command attention — bold, minimal, and everything between.
          </p> */}
          <div className="hero-line" />
        </div>

        {/* FILTERS */}
        <div className="filters">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn${active === f ? " on" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid">
          {filtered.map((logo) => (
            <div
              key={logo.id}
              className="card"
              onMouseEnter={() => setHovered(logo.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="card-bg" style={{ background: logo.bg }} />
              <div className="card-body">
                <span className="card-icon">{logo.icon}</span>
                <div className={`card-name${logo.light ? " light-text" : ""}`}>{logo.name}</div>
                <div className={`card-cat${logo.light ? " light-text" : ""}`}>{logo.category}</div>
              </div>
              <div className="card-hover">
                <span
                  className="card-badge"
                  style={{ color: logo.accent, borderColor: logo.accent }}
                >
                  {logo.tag}
                </span>
                <span className="card-cta">View Project →</span>
              </div>
            </div>
          ))}
        </div>

        {/* STATS */}
        <div className="stats">
          <div className="stat">
            <div className="stat-n">120+</div>
            <div className="stat-l">Logos Created</div>
          </div>
          <div className="stat">
            <div className="stat-n">48</div>
            <div className="stat-l">Happy Clients</div>
          </div>
          <div className="stat">
            <div className="stat-n">1</div>
            <div className="stat-l">Years Active</div>
          </div>
        </div>
      </div>
    </>
  );
}