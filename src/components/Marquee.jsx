// src/components/Marquee.jsx
export default function Marquee({ items = [], speed = 30, reverse = false, accent = false }) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div style={{
      overflow: "hidden",
      borderTop: "1px solid #222",
      borderBottom: "1px solid #222",
      background: accent ? "var(--yellow)" : "transparent",
      padding: "0.6rem 0",
      whiteSpace: "nowrap",
    }}>
      <div style={{
        display: "inline-flex",
        animation: `marquee${reverse ? "Rev" : ""} ${speed}s linear infinite`,
        gap: "0",
      }}>
        {repeated.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              fontWeight: "700",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: accent ? "var(--black)" : "var(--white)",
              padding: "0 2.5rem",
              opacity: accent ? 1 : 0.7,
            }}
          >
            {item} <span style={{ color: accent ? "var(--black)" : "var(--yellow)", opacity: 0.8 }}>★</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRev {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}