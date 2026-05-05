import { useEffect, useRef } from "react";

const stats = [
  { num: "3+",   label: "Tahun Belajar" },
  { num: "12+",  label: "Proyek Selesai" },
  { num: "2023", label: "Tahun Lulus" },
  { num: "TKJ",  label: "Jurusan SMK" },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            e.target.querySelectorAll(".reveal").forEach((el) =>
              el.classList.add("visible")
            );
        }),
      { threshold: 0.08 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="sec-pad"
      style={{
        background: "var(--bg-alt)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Watermark */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          right: "-1rem",
          transform: "translateY(-50%)",
          fontFamily: "var(--font-d)",
          fontSize: "clamp(6rem, 18vw, 20rem)",
          color: "var(--border)",
          letterSpacing: "0.02em",
          userSelect: "none",
          lineHeight: 1,
          pointerEvents: "none",
          opacity: 0.5,
        }}
      >
        ABOUT
      </div>

      <div className="container" style={{ position: "relative" }}>
        <div className="about-layout">

          {/* LEFT: Photo */}
          <div className="reveal about-photo-col">
            <div style={{ position: "relative" }}>
              <div
                style={{
                  width: "100%",
                  aspectRatio: "3 / 4",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <img
  src="/foto/foto1.jpeg"
  alt="Sry Desi Marbun"
  onError={(e) => {
    e.currentTarget.style.display = "none";
  }}
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block"
  }}
/>
              </div>

              {/* Accent border offset */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-14px",
                  right: "-14px",
                  width: "72%",
                  height: "72%",
                  border: "1px solid var(--accent)",
                  zIndex: -1,
                  pointerEvents: "none",
                }}
              />

              {/* Floating label */}
              <div
                style={{
                  position: "absolute",
                  top: "1.2rem",
                  left: "-1px",
                  background: "var(--accent)",
                  color: "#0a0a0a",
                  fontFamily: "var(--font-m)",
                  fontSize: "0.52rem",
                  fontWeight: "700",
                  letterSpacing: "0.18em",
                  padding: "0.35rem 0.9rem",
                  textTransform: "uppercase",
                }}
              >
                Open to Work
              </div>
            </div>
          </div>

          {/* RIGHT: Text */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem" }}>

            {/* Label + heading */}
            <div className="reveal">
              <div className="sec-label">001 / Tentang Saya</div>
              <h2
                className="big-h"
                style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)", marginTop: "0.4rem" }}
              >
                Halo, Aku
                <br />
                <span style={{ color: "var(--accent)" }}>Sry Desi.</span>
              </h2>
            </div>

            {/* Origin badges */}
            <div
              className="reveal d1"
              style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
            >
              {["Parlilitan Baringan", "Sumatra Utara", "TKJ 2023"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: "var(--font-m)",
                    fontSize: "0.52rem",
                    letterSpacing: "0.15em",
                    padding: "0.28rem 0.7rem",
                    border: "1px solid var(--border-s)",
                    color: "var(--fg-muted)",
                    textTransform: "uppercase",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Bio */}
            <p
              className="reveal d2"
              style={{
                fontFamily: "var(--font-b)",
                fontSize: "1rem",
                color: "var(--fg-muted)",
                lineHeight: 1.85,
              }}
            >
              Lulusan SMK Negeri 1 Pekanbaru jurusan{" "}
              <strong style={{ color: "var(--fg)", fontWeight: 500 }}>
                Teknik Jaringan Komputer (TKJ)
              </strong>{" "}
              tahun 2023. Berasal dari Parlilitan Baringan, Sumatra Utara —
              kini mengembangkan diri di bidang web development dan desain UI.
            </p>

            <p
              className="reveal d3"
              style={{
                fontFamily: "var(--font-b)",
                fontSize: "1rem",
                color: "var(--fg-muted)",
                lineHeight: 1.85,
              }}
            >
              Dengan latar belakang jaringan komputer, aku memahami cara kerja
              sistem dari akar sampai antarmuka. Setiap proyek adalah
              kesempatan belajar — dan aku tidak pernah berhenti.
            </p>

            {/* CTA */}
            <div
              className="reveal d4"
              style={{
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
                paddingTop: "0.4rem",
              }}
            >
              
              <a  href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                GITHUB
              </a>
              <a href="/cv.pdf" download className="btn btn-ghost">
                DOWNLOAD CV
              </a>
            </div>

            {/* Stats strip */}
            <div
              className="reveal d4"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                borderTop: "1px solid var(--border)",
                marginTop: "0.5rem",
              }}
            >
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  style={{
                    padding: "1.2rem 0.5rem",
                    borderRight:
                      i < stats.length - 1
                        ? "1px solid var(--border)"
                        : "none",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-d)",
                      fontSize: "2rem",
                      color: "var(--accent)",
                      lineHeight: 1,
                    }}
                  >
                    {s.num}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-m)",
                      fontSize: "0.48rem",
                      letterSpacing: "0.18em",
                      color: "var(--fg-faint)",
                      marginTop: "0.35rem",
                      textTransform: "uppercase",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      <style>{`
        .about-layout {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 5rem;
          align-items: center;
        }
        @media (max-width: 900px) {
          .about-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .about-photo-col {
            max-width: 360px;
            margin: 0 auto;
            width: 100%;
          }
        }
        @media (max-width: 480px) {
          .about-layout { gap: 2.5rem; }
          .about-photo-col { max-width: 100%; }
        }
      `}</style>
    </section>
  );
}

function PhotoPlaceholder() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        background: "var(--bg-card)",
      }}
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--border-s)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>

      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: "var(--font-m)",
            fontSize: "0.55rem",
            letterSpacing: "0.22em",
            color: "var(--fg-faint)",
            textTransform: "uppercase",
            marginBottom: "0.3rem",
          }}
        >
          Sry Desi Marbun
        </div>
        <div
          style={{
            fontFamily: "var(--font-m)",
            fontSize: "0.44rem",
            letterSpacing: "0.14em",
            color: "var(--border-s)",
            textTransform: "uppercase",
          }}
        >
          Tambahkan foto di About.jsx
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: "52px",
          height: "52px",
          background: "var(--accent)",
        }}
      />
    </div>
  );
}