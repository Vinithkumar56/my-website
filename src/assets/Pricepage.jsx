import { useState } from "react";

const plans = [
  {
    id: "basic",
    name: "Basic Logo",
    price: "499",
    features: ["1 Concept", "2 Revisions", "Fast Delivery"],
    featured: false,
    accent: "#e53e3e",
  },
  {
    id: "standard",
    name: "Standard Logo",
    price: "999",
    features: ["2 Concepts", "4 Revisions", "High Quality"],
    featured: true,
    accent: "#e53e3e",
  },
  {
    id: "premium",
    name: "Premium Logo",
    price: "1399",
    features: ["3 Concepts", "Unlimited Revisions", "Brand Kit"],
    featured: false,
    accent: "#e53e3e",
  },
];

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="8" fill="#e53e3e" opacity="0.15" />
    <path
      d="M4.5 8L7 10.5L11.5 6"
      stroke="#e53e3e"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Pricepage() {
  const [hovered, setHovered] = useState(null);
  const [clicked, setClicked] = useState(null);

  const handleClick = (id) => {
    setClicked(id);
    setTimeout(() => setClicked(null), 300);
  };

  return (
    <div style={styles.page}>
      {/* Ambient background blobs */}
      <div style={styles.blobRed} />
      <div style={styles.blobDark} />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <span style={styles.eyebrow}>✦ LOGO DESIGN</span>
          <h2 style={styles.title}>
            Our Logo Design
            <br />
            <span style={styles.titleAccent}>Packages</span>
          </h2>
          <p style={styles.subtitle}>
            Professional logos crafted with precision and purpose
          </p>
        </div>

        {/* Cards */}
        <div style={styles.grid}>
          {plans.map((plan, i) => {
            const isHovered = hovered === plan.id;
            const isClicked = clicked === plan.id;
            const isFeatured = plan.featured;

            return (
              <div
                key={plan.id}
                style={{
                  ...styles.card,
                  ...(isFeatured ? styles.cardFeatured : {}),
                  ...(isHovered && !isFeatured ? styles.cardHovered : {}),
                  transform: isClicked
                    ? "scale(0.97)"
                    : isFeatured
                    ? isHovered
                      ? "translateY(-10px) scale(1.03)"
                      : "translateY(-6px) scale(1.02)"
                    : isHovered
                    ? "translateY(-6px)"
                    : "translateY(0)",
                  animationDelay: `${i * 0.1}s`,
                }}
                onMouseEnter={() => setHovered(plan.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {isFeatured && (
                  <div style={styles.popularBadge}>
                    <span>★ MOST POPULAR</span>
                  </div>
                )}

                <div style={styles.cardTop}>
                  <div style={styles.planName}>{plan.name}</div>

                  <div style={styles.priceRow}>
                    <span style={styles.rupee}>₹</span>
                    <span
                      style={{
                        ...styles.price,
                        ...(isFeatured ? styles.priceFeatured : {}),
                      }}
                    >
                      {plan.price}
                    </span>
                  </div>

                  <div
                    style={{
                      ...styles.divider,
                      background: isFeatured
                        ? "rgba(255,255,255,0.25)"
                        : "rgba(255,255,255,0.07)",
                    }}
                  />
                </div>

                <ul style={styles.featureList}>
                  {plan.features.map((f) => (
                    <li key={f} style={styles.featureItem}>
                      <CheckIcon />
                      <span
                        style={{
                          ...styles.featureText,
                          ...(isFeatured ? styles.featureTextFeatured : {}),
                        }}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  style={{
                    ...styles.btn,
                    ...(isFeatured ? styles.btnFeatured : {}),
                    ...(isHovered ? styles.btnHovered : {}),
                  }}
                  onClick={() => handleClick(plan.id)}
                >
                  Get Started
                  <span style={styles.btnArrow}>→</span>
                </button>
              </div>
            );
          })}
        </div>

        <p style={styles.footer}>
          All packages include source files & lifetime support
        </p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50%       { opacity: 0.9; transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0d0d0d",
    fontFamily: "'DM Sans', sans-serif",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 16px",
    position: "relative",
    overflow: "hidden",
  },
  blobRed: {
    position: "absolute",
    top: "-80px",
    right: "-80px",
    width: "300px",
    height: "500px",
    background:
      "radial-gradient(circle, rgba(229,62,62,0.18) 0%, transparent 70%)",
    borderRadius: "50%",
    animation: "pulse 6s ease-in-out infinite",
    pointerEvents: "none",
  },
  blobDark: {
    position: "absolute",
    bottom: "-100px",
    left: "-100px",
    width: "500px",
    height: "500px",
    background:
      "radial-gradient(circle, rgba(229,62,62,0.08) 0%, transparent 70%)",
    borderRadius: "50%",
    animation: "pulse 8s ease-in-out infinite reverse",
    pointerEvents: "none",
  },
  container: {
    maxWidth: "960px",
    width: "100%",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: "48px",
    animation: "fadeUp 0.6s ease both",
  },
  eyebrow: {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.2em",
    color: "#e53e3e",
    marginBottom: "16px",
    textTransform: "uppercase",
    background: "rgba(229,62,62,0.1)",
    padding: "6px 14px",
    borderRadius: "999px",
    border: "1px solid rgba(229,62,62,0.2)",
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(32px, 7vw, 45px)",
    fontWeight: "750",
    color: "#ffffff",
    lineHeight: "1.1",
    marginBottom: "14px",
    letterSpacing: "-0.05em",
    
  },
  titleAccent: {
    color: "#e53e3e",
  },
  subtitle: {
    fontSize: "15px",
    color: "rgba(255,255,255,0.4)",
    maxWidth: "340px",
    margin: "0 auto",
    lineHeight: "1.6",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
    alignItems: "center",
  },
  card: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "20px",
    padding: "32px 28px",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    animation: "fadeUp 0.6s ease both",
    backdropFilter: "blur(8px)",
  },
  cardFeatured: {
    background: "linear-gradient(145deg, #c0392b 0%, #e53e3e 50%, #c0392b 100%)",
    border: "1px solid rgba(255,100,100,0.4)",
    boxShadow:
      "0 20px 60px rgba(229,62,62,0.35), 0 0 0 1px rgba(255,120,120,0.2)",
  },
  cardHovered: {
    border: "1px solid rgba(229,62,62,0.3)",
    background: "rgba(229,62,62,0.07)",
  },
  popularBadge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.2)",
    color: "#fff",
    fontSize: "10px",
    fontWeight: "400",
    letterSpacing: "0.15em",
    padding: "5px 12px",
    borderRadius: "999px",
    marginBottom: "20px",
    border: "1px solid rgba(255,255,255,0.3)",
  },
  cardTop: {},
  planName: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "20px",
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: "10px",
    letterSpacing: "-0.01em",
  },
  priceRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "3px",
    marginBottom: "20px",
  },
  rupee: {
    fontSize: "20px",
    fontWeight: "700",
    color: "rgba(255,255,255,0.6)",
    marginTop: "6px",
  },
  price: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "48px",
    fontWeight: "800",
    color: "#ffffff",
    lineHeight: "1",
    letterSpacing: "-0.03em",
  },
  priceFeatured: {
    color: "#ffffff",
  },
  divider: {
    height: "1px",
    marginBottom: "20px",
  },
  featureList: {
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "28px",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  featureText: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.65)",
    fontWeight: "500",
  },
  featureTextFeatured: {
    color: "rgba(255,255,255,0.9)",
  },
  btn: {
    width: "100%",
    padding: "14px 20px",
    background: "#e53e3e",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    letterSpacing: "0.03em",
  },
  btnFeatured: {
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(4px)",
    border: "1px solid rgba(255,255,255,0.3)",
  },
  btnHovered: {
    background: "#c0392b",
    transform: "translateY(-1px)",
    boxShadow: "0 6px 20px rgba(229,62,62,0.4)",
  },
  btnArrow: {
    fontSize: "16px",
    transition: "transform 0.2s",
  },
  footer: {
    textAlign: "center",
    marginTop: "36px",
    fontSize: "13px",
    color: "rgba(255,255,255,0.25)",
    letterSpacing: "0.03em",
  },
};