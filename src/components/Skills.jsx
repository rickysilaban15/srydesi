// src/components/Skills.jsx
import { useEffect, useRef } from "react";

const skills = [
  { name: "HTML / CSS",   level: 90, cat: "Frontend" },
  { name: "JavaScript",   level: 75, cat: "Frontend" },
  { name: "React.js",     level: 65, cat: "Frontend" },
  { name: "PHP",          level: 70, cat: "Backend"  },
  { name: "MySQL",        level: 75, cat: "Backend"  },
  { name: "Python",       level: 55, cat: "Lainnya"  },
  { name: "Git & GitHub", level: 70, cat: "Tools"    },
  { name: "Figma",        level: 60, cat: "Design"   },
];

const tools = [
  "VS Code", "Git", "GitHub", "XAMPP", "Postman",
  "Figma", "Canva", "Vercel", "Netlify", "Linux CLI",
];

const facts = [
  "Belajar otodidak dari dokumentasi resmi dan video tutorial",
  "Terbiasa mengerjakan proyek dari nol hingga deployment",
  "Produktif bekerja dengan metode time-blocking dan to-do list",
  "Selalu menyimpan catatan belajar untuk referensi ke depan",
  "Terbuka untuk feedback dan terus memperbaiki kode",
];

function SkillBar({ skill, delay }) {
  const barRef  = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => {
              if (barRef.current) barRef.current.style.width = `${skill.level}%`;
            }, delay);
          }
        }),
      { threshold: 0.3 }
    );
    if (wrapRef.current) observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, [delay, skill.level]);

  return (
    <div ref={wrapRef} style={{ marginBottom: "1.4rem" }}>
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "baseline", marginBottom: "0.45rem",
      }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem" }}>
          <span style={{ fontFamily: "var(--font-b)", fontSize: "0.9rem", color: "var(--fg)" }}>
            {skill.name}
          </span>
          <span style={{
            fontFamily: "var(--font-m)", fontSize: "0.46rem",
            color: "var(--fg-faint)", letterSpacing: "0.14em", textTransform: "uppercase",
          }}>
            {skill.cat}
          </span>
        </div>
        <span style={{
          fontFamily: "var(--font-m)", fontSize: "0.6rem",
          color: "var(--accent)", letterSpacing: "0.05em",
        }}>
          {skill.level}%
        </span>
      </div>

      {/* Track */}
      <div style={{ background: "var(--border)", height: "3px", position: "relative", borderRadius: "2px" }}>
        <div
          ref={barRef}
          style={{
            position: "absolute",
            top: 0, left: 0, bottom: 0,
            width: "0%",
            background: "var(--accent)",
            borderRadius: "2px",
            transition: `width 1.2s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{
      background: "var(--bg)",
      padding: "8rem 2rem",
      position: "relative",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          marginBottom: "4rem",
          borderBottom: "1px solid var(--border)",
          paddingBottom: "2rem",
        }}>
          <div style={{
            fontFamily: "var(--font-m)", fontSize: "0.6rem",
            letterSpacing: "0.3em", color: "var(--fg-faint)",
            textTransform: "uppercase", marginBottom: "0.75rem",
          }}>
            003 / Kemampuan
          </div>
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "flex-end", flexWrap: "wrap", gap: "1rem",
          }}>
            <h2 style={{
              fontFamily: "var(--font-d)",
              fontSize: "clamp(2.5rem, 7vw, 6rem)",
              lineHeight: 0.9, letterSpacing: "0.02em", color: "var(--fg)",
            }}>
              SKILL<br />
              <span style={{ color: "var(--accent)" }}>STACK.</span>
            </h2>
            <p style={{
              fontFamily: "var(--font-b)", fontSize: "0.88rem",
              color: "var(--fg-muted)", maxWidth: "240px", lineHeight: 1.7,
            }}>
              Teknologi dan alat yang saya gunakan dalam membangun produk digital.
            </p>
          </div>
        </div>

        {/* Body grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "start",
        }}>

          {/* LEFT — Skill bars */}
          <div>
            <div style={{
              fontFamily: "var(--font-m)", fontSize: "0.52rem",
              letterSpacing: "0.25em", color: "var(--fg-faint)",
              textTransform: "uppercase", marginBottom: "2rem",
            }}>
              Level Kompetensi
            </div>
            {skills.map((s, i) => (
              <SkillBar key={s.name} skill={s} delay={i * 80} />
            ))}
          </div>

          {/* RIGHT — Tools + Facts */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>

            {/* Tools */}
            <div>
              <div style={{
                fontFamily: "var(--font-m)", fontSize: "0.52rem",
                letterSpacing: "0.25em", color: "var(--fg-faint)",
                textTransform: "uppercase", marginBottom: "1.2rem",
              }}>
                Tools & Environment
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {tools.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: "var(--font-m)", fontSize: "0.52rem",
                      letterSpacing: "0.1em", padding: "0.35rem 0.8rem",
                      border: "1px solid var(--border)", color: "var(--fg-muted)",
                      background: "var(--bg-alt)", transition: "all 0.2s", cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.background  = "var(--accent)";
                      e.currentTarget.style.color       = "var(--bg-inv)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.background  = "var(--bg-alt)";
                      e.currentTarget.style.color       = "var(--fg-muted)";
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Facts card */}
            <div style={{
              border: "1px solid var(--border)",
              padding: "2rem",
              background: "var(--bg-card)",
            }}>
              <div style={{
                fontFamily: "var(--font-m)", fontSize: "0.52rem",
                letterSpacing: "0.25em", color: "var(--fg-faint)",
                textTransform: "uppercase", marginBottom: "1.5rem",
              }}>
                Cara Kerja Saya
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {facts.map((f, i) => (
                  <div key={i} style={{
                    fontFamily: "var(--font-b)", fontSize: "0.88rem",
                    color: "var(--fg-muted)", lineHeight: 1.7,
                    padding: "0.7rem 0",
                    borderBottom: i < facts.length - 1 ? "1px solid var(--border)" : "none",
                    display: "flex", alignItems: "flex-start", gap: "0.75rem",
                  }}>
                    <span style={{
                      width: "5px", height: "5px", borderRadius: "50%",
                      background: "var(--accent)", flexShrink: 0,
                      marginTop: "0.6rem",
                    }} />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Mini stat strip */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
              borderTop: "1px solid var(--border)",
            }}>
              {[
                { num: "8+",  label: "Teknologi" },
                { num: "10+", label: "Tools"     },
                { num: "3+",  label: "Tahun"     },
              ].map((s, i, arr) => (
                <div key={s.label} style={{
                  padding: "1.2rem 0.5rem",
                  borderRight: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                  textAlign: "center",
                }}>
                  <div style={{
                    fontFamily: "var(--font-d)", fontSize: "2rem",
                    color: "var(--accent)", lineHeight: 1,
                  }}>
                    {s.num}
                  </div>
                  <div style={{
                    fontFamily: "var(--font-m)", fontSize: "0.46rem",
                    letterSpacing: "0.18em", color: "var(--fg-faint)",
                    marginTop: "0.3rem", textTransform: "uppercase",
                  }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #skills > div > div:last-child {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}