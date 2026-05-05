// src/components/Footer.jsx

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: "var(--black)",
      borderTop: "1px solid #1a1a1a",
      padding: "3rem 2rem",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "2rem",
      }}>
        {/* Logo */}
        <div style={{
          fontFamily: "var(--font-display)",
          fontSize: "2rem",
          color: "var(--yellow)",
          letterSpacing: "0.08em",
        }}>
          Sry Desi Marbun
        </div>

        {/* Credit */}
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6rem",
          color: "#444",
          letterSpacing: "0.15em",
          textAlign: "center",
        }}>
          © {year} SRY DESI MARBUN<br />
         
        </div>

        {/* Back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            background: "none",
            border: "1px solid #222",
            color: "var(--white)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            padding: "0.6rem 1.2rem",
            cursor: "pointer",

            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={e => { e.target.style.borderColor = "var(--yellow)"; e.target.style.color = "var(--yellow)"; }}
          onMouseLeave={e => { e.target.style.borderColor = "#222"; e.target.style.color = "var(--white)"; }}
        >
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  );
}