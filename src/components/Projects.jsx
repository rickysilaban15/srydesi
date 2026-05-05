// src/components/Projects.jsx
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: 1,
    title: "TOKO ONLINE BATIK",
    type: "Web App",
    year: "2024",
    tag: "PROJECT TERBAIK",
    desc: "E-commerce batik lokal dengan fitur keranjang, pembayaran, dan dashboard admin. Dibangun pakai PHP + MySQL untuk tugas akhir PKL.",
    tech: ["PHP", "MySQL", "Bootstrap", "jQuery"],
    accent: "#6d4c2a",
  },
  {
    id: 2,
    title: "SISTEM ABSENSI QR",
    type: "Desktop App",
    year: "2023",
    tag: "PALING POPULER",
    desc: "Aplikasi absensi siswa menggunakan QR code. Guru bisa generate QR dan rekap kehadiran otomatis. Dibuat pakai Python + Tkinter.",
    tech: ["Python", "Tkinter", "SQLite", "OpenCV"],
    accent: "#c0392b",
  },
  {
    id: 3,
    title: "LANDING PAGE KAFE",
    type: "Website",
    year: "2024",
    tag: "DESAIN KEREN",
    desc: "Landing page aesthetic untuk kafe lokal dengan animasi parallax, galeri menu, dan form reservasi meja online.",
    tech: ["React", "CSS3", "GSAP", "Netlify"],
    accent: "#5b21b6",
  },
  {
    id: 4,
    title: "APP CATATAN SISWA",
    type: "Mobile-friendly",
    year: "2023",
    tag: "PERSONAL PROJECT",
    desc: "Web app catatan pelajaran berbasis browser yang responsif. Fitur: kategori, search, dark mode, dan export PDF.",
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    accent: "#0e7490",
  },
];

const INDEX_LABELS = ["01", "02", "03", "04"];

function ProjectCard({ project, index, onClick }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => {
              e.target.style.opacity = "1";
              e.target.style.transform = "translateY(0)";
            }, index * 100);
          }
        }),
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      onClick={() => onClick(project)}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderTop: `3px solid ${project.accent}`,
        padding: "2rem",
        cursor: "pointer",
        opacity: 0,
        transform: "translateY(32px)",
        transition: "opacity 0.6s ease, transform 0.6s ease, box-shadow 0.25s",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.querySelector(".card-arrow").style.transform = "translate(3px,-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.querySelector(".card-arrow").style.transform = "translate(0,0)";
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{
          fontFamily: "var(--font-m)",
          fontSize: "0.5rem",
          letterSpacing: "0.2em",
          color: project.accent,
          textTransform: "uppercase",
          background: `${project.accent}18`,
          padding: "0.25rem 0.6rem",
          border: `1px solid ${project.accent}35`,
        }}>
          {project.tag}
        </span>
        <span style={{
          fontFamily: "var(--font-m)",
          fontSize: "0.5rem",
          letterSpacing: "0.15em",
          color: "var(--fg-faint)",
        }}>
          {INDEX_LABELS[index]}
        </span>
      </div>

      {/* Title */}
      <div>
        <h3 style={{
          fontFamily: "var(--font-d)",
          fontSize: "clamp(1.3rem, 2.5vw, 1.9rem)",
          letterSpacing: "0.02em",
          color: "var(--fg)",
          lineHeight: 1.1,
          marginBottom: "0.3rem",
        }}>
          {project.title}
        </h3>
        <div style={{
          fontFamily: "var(--font-m)",
          fontSize: "0.52rem",
          color: "var(--fg-muted)",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
        }}>
          {project.type} &nbsp;·&nbsp; {project.year}
        </div>
      </div>

      {/* Description */}
      <p style={{
        fontFamily: "var(--font-b)",
        fontSize: "0.88rem",
        color: "var(--fg-muted)",
        lineHeight: 1.75,
        flexGrow: 1,
      }}>
        {project.desc}
      </p>

      {/* Tech pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
        {project.tech.map((t) => (
          <span key={t} style={{
            fontFamily: "var(--font-m)",
            fontSize: "0.5rem",
            letterSpacing: "0.1em",
            padding: "0.22rem 0.55rem",
            border: "1px solid var(--border)",
            color: "var(--fg-muted)",
            background: "var(--bg-alt)",
          }}>
            {t}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderTop: "1px solid var(--border)",
        paddingTop: "1rem",
        marginTop: "0.25rem",
      }}>
        <span style={{
          fontFamily: "var(--font-m)",
          fontSize: "0.5rem",
          letterSpacing: "0.15em",
          color: "var(--fg-faint)",
          textTransform: "uppercase",
        }}>
          Lihat Detail
        </span>
        <span className="card-arrow" style={{
          color: project.accent,
          fontSize: "1rem",
          transition: "transform 0.2s",
          lineHeight: 1,
        }}>
          ↗
        </span>
      </div>
    </div>
  );
}

function Modal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        backdropFilter: "blur(6px)",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg-card)",
          borderTop: `4px solid ${project.accent}`,
          border: "1px solid var(--border)",
          maxWidth: "560px",
          width: "100%",
          padding: "2.5rem",
          position: "relative",
          animation: "slideUp 0.25s ease",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1.2rem", right: "1.2rem",
            background: "none",
            border: "1px solid var(--border)",
            color: "var(--fg)",
            width: "2rem", height: "2rem",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            fontSize: "0.9rem",
            lineHeight: 1,
          }}
        >
          ✕
        </button>

        {/* Meta */}
        <div style={{
          fontFamily: "var(--font-m)",
          fontSize: "0.52rem",
          color: project.accent,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: "0.6rem",
        }}>
          {project.type} &nbsp;/&nbsp; {project.year}
        </div>

        {/* Title */}
        <h2 style={{
          fontFamily: "var(--font-d)",
          fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
          color: "var(--fg)",
          letterSpacing: "0.02em",
          lineHeight: 1,
          marginBottom: "1.2rem",
        }}>
          {project.title}
        </h2>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--border)", marginBottom: "1.2rem" }} />

        {/* Description */}
        <p style={{
          fontFamily: "var(--font-b)",
          color: "var(--fg-muted)",
          lineHeight: 1.8,
          marginBottom: "1.8rem",
          fontSize: "0.95rem",
        }}>
          {project.desc}
        </p>

        {/* Tech stack */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{
            fontFamily: "var(--font-m)",
            fontSize: "0.5rem",
            color: "var(--fg-faint)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "0.7rem",
          }}>
            Tech Stack
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {project.tech.map((t) => (
              <span key={t} style={{
                fontFamily: "var(--font-m)",
                fontSize: "0.55rem",
                padding: "0.35rem 0.75rem",
                background: `${project.accent}12`,
                border: `1px solid ${project.accent}35`,
                color: project.accent,
                letterSpacing: "0.1em",
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button style={{
            background: project.accent,
            color: "#fff",
            border: "none",
            fontFamily: "var(--font-m)",
            fontSize: "0.6rem",
            fontWeight: "700",
            letterSpacing: "0.15em",
            padding: "0.75rem 1.8rem",
            cursor: "pointer",
            textTransform: "uppercase",
          }}>
            Lihat Demo
          </button>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              color: "var(--fg)",
              border: "1px solid var(--border-s)",
              fontFamily: "var(--font-m)",
              fontSize: "0.6rem",
              letterSpacing: "0.15em",
              padding: "0.75rem 1.8rem",
              cursor: "pointer",
              textTransform: "uppercase",
            }}
          >
            Tutup
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes slideUp { from { opacity:0; transform:translateY(24px) } to { opacity:1; transform:translateY(0) } }
      `}</style>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" style={{
      background: "var(--bg-alt)",
      padding: "8rem 2rem",
      position: "relative",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "3.5rem",
          flexWrap: "wrap",
          gap: "1rem",
          borderBottom: "1px solid var(--border)",
          paddingBottom: "2rem",
        }}>
          <div>
            <div style={{
              fontFamily: "var(--font-m)",
              fontSize: "0.6rem",
              letterSpacing: "0.3em",
              color: "var(--fg-faint)",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}>
              002 / Portofolio
            </div>
            <h2 style={{
              fontFamily: "var(--font-d)",
              fontSize: "clamp(2.5rem, 7vw, 6rem)",
              lineHeight: 0.9,
              letterSpacing: "0.02em",
              color: "var(--fg)",
            }}>
              PROYEK<br />
              <span style={{ color: "var(--accent)" }}>PILIHAN.</span>
            </h2>
          </div>
          <p style={{
            fontFamily: "var(--font-b)",
            fontSize: "0.88rem",
            color: "var(--fg-muted)",
            maxWidth: "240px",
            lineHeight: 1.7,
          }}>
            Kumpulan karya yang mencerminkan perjalanan belajar dan eksplorasi teknologi.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onClick={setSelected} />
          ))}
        </div>

      </div>

      <Modal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}