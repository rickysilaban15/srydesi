import { useEffect, useRef, useState } from "react";

const photos = [
  { id: 1, src: "/foto/foto1.jpeg", alt: "Foto 1", label: "Foto 1", sub: "Gallery 1", span: "normal" },
  { id: 2, src: "/foto/foto2.jpeg", alt: "Foto 2", label: "Foto 2", sub: "Gallery 2", span: "normal" },
  { id: 3, src: "/foto/foto3.jpeg", alt: "Foto 3", label: "Foto 3", sub: "Gallery 3", span: "tall" },
  { id: 4, src: "/foto/foto4.jpeg", alt: "Foto 4", label: "Foto 4", sub: "Gallery 4", span: "wide" },
  { id: 5, src: "/foto/foto5.jpeg", alt: "Foto 5", label: "Foto 5", sub: "Gallery 5", span: "normal" },
  { id: 6, src: "/foto/foto6.jpeg", alt: "Foto 6", label: "Foto 6", sub: "Gallery 6", span: "normal" },
  { id: 7, src: "/foto/foto7.jpeg", alt: "Foto 7", label: "Foto 7", sub: "Gallery 7", span: "normal" },
  { id: 8, src: "/foto/foto8.jpeg", alt: "Foto 8", label: "Foto 8", sub: "Gallery 8", span: "normal" },
];

export default function Gallery() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      ref={ref}
      className="sec-pad"
      style={{
        background: "var(--bg-alt)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="container">
        {/* Header */}
        <div className="reveal" style={{ marginBottom: "3rem" }}>
          <div className="sec-label">004 / Galeri</div>
          <h2
            className="big-h"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)", marginBottom: "1rem" }}
          >
            Foto &amp;<br />Keseharian
          </h2>
          <p
            style={{
              fontFamily: "var(--font-b)",
              fontSize: "0.9rem",
              color: "var(--fg-muted)",
              maxWidth: "420px",
              lineHeight: 1.7,
            }}
          >
            Beberapa momen dari keseharian, kegiatan sekolah, dan hal-hal yang
            berarti bagiku.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridAutoRows: "220px",
            gap: "1rem",
          }}
        >
          {photos.map((photo, i) => (
            <GalleryCard
              key={photo.id}
              photo={photo}
              delay={i * 0.08}
            />
          ))}
        </div>

        
      </div>

      <style>{`
        @media (max-width: 768px) {
          #gallery .gallery-grid-inner {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          #gallery .gallery-grid-inner {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

function GalleryCard({ photo, delay }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const spanStyle = {
    tall: { gridRow: "span 2" },
    wide: { gridColumn: "span 2" },
    normal: {},
  }[photo.span] ?? {};

  return (
    <div
      className="reveal"
      style={{
        ...spanStyle,
        transitionDelay: `${delay}s`,
        position: "relative",
        overflow: "hidden",
        border: `1px solid ${hovered ? "var(--accent)" : "var(--border)"}`,
        transition: "border-color 0.25s, transform 0.25s",
        transform: hovered ? "scale(1.015)" : "scale(1)",
        cursor: "pointer",

      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!imgError ? (
  <img
    src={photo.src}
    alt={photo.alt}
    onError={() => setImgError(true)}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    }}
  />
) : (
  <Placeholder label={photo.label} />
)}

      {/* Overlay on hover */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(10,10,10,0.78)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.25s",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.4rem",
          padding: "1rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-d)",
            fontSize: "1.2rem",
            color: "var(--accent)",
            letterSpacing: "0.05em",
          }}
        >
          {photo.label}
        </div>
        <div
          style={{
            fontFamily: "var(--font-m)",
            fontSize: "0.5rem",
            letterSpacing: "0.2em",
            color: "var(--fg-muted)",
            textTransform: "uppercase",
          }}
        >
          {photo.sub}
        </div>
      </div>

      {/* Always-visible bottom label */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "0.5rem 0.8rem",
          background: "linear-gradient(transparent, rgba(0,0,0,0.65))",
          fontFamily: "var(--font-m)",
          fontSize: "0.48rem",
          letterSpacing: "0.15em",
          color: "#ddd",
          textTransform: "uppercase",
          opacity: hovered ? 0 : 1,
          transition: "opacity 0.2s",
        }}
      >
        {photo.label}
      </div>
    </div>
  );
}

// Shown when image path belum diganti / tidak ditemukan
function Placeholder({ label }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "var(--bg-card)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.6rem",
      }}
    >
      {/* Camera icon (SVG, no emoji) */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--fg-faint)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
      <span
        style={{
          fontFamily: "var(--font-m)",
          fontSize: "0.5rem",
          letterSpacing: "0.18em",
          color: "var(--fg-faint)",
          textAlign: "center",
          padding: "0 1rem",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-m)",
          fontSize: "0.42rem",
          letterSpacing: "0.12em",
          color: "var(--border-s)",
          textTransform: "uppercase",
        }}
      >
        Tambahkan foto
      </span>
    </div>
  );
}