import { useEffect, useRef, useState } from "react";
import DraggableSticker from "./DraggableSticker";

export default function Hero() {
  const titleRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(60px)";
    const t = setTimeout(() => {
      el.style.transition = "all 1s cubic-bezier(0.16,1,0.3,1)";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const pX = (mousePos.x / (window.innerWidth  || 1) - 0.5) * 20;
  const pY = (mousePos.y / (window.innerHeight || 1) - 0.5) * 20;

  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "0 2rem", paddingTop: "80px",
      background: "var(--bg)", position: "relative", overflow: "hidden",
    }}>
      {/* Grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(var(--border) 1px, transparent 1px),
          linear-gradient(90deg, var(--border) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
        opacity: 0.4, pointerEvents: "none",
      }} />

      {/* Blob */}
      <div style={{
        position: "absolute", width: "600px", height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(232,255,71,0.07) 0%, transparent 70%)",
        top: "50%", left: "60%",
        transform: `translate(-50%, -50%) translate(${pX}px, ${pY}px)`,
        transition: "transform 0.3s ease", pointerEvents: "none",
      }} />

      {/* Content */}
      <div style={{ maxWidth: "1140px", margin: "0 auto", width: "100%", position: "relative" }}>
        {/* Tag */}
        <div style={{
          fontFamily: "var(--font-m)", fontSize: "0.62rem", letterSpacing: "0.3em",
          color: "var(--accent)", marginBottom: "2rem",
          opacity: 0, animation: "fadeUp 0.8s 0.5s forwards",
          textTransform: "uppercase",
        }}>
          SMK Negeri 1 Pekanbaru / Lulusan 2023 / TKJ
        </div>

        {/* Title */}
        <div ref={titleRef}>
          <h1 style={{
            fontFamily: "var(--font-d)",
            fontSize: "clamp(4rem, 13vw, 14rem)",
            lineHeight: "0.9", letterSpacing: "0.02em",
            color: "var(--fg)", marginBottom: "0.1em",
          }}>
            Sry<br />
            <span style={{ color: "var(--accent)" }}>Desi Marbun</span>
          </h1>
        </div>

        {/* Sub */}
        <div style={{
          display: "flex", alignItems: "flex-end",
          justifyContent: "space-between", flexWrap: "wrap",
          gap: "2rem", marginTop: "3rem",
        }}>
          <p style={{
            fontFamily: "var(--font-b)", fontSize: "clamp(1rem, 2vw, 1.25rem)",
            color: "var(--fg-muted)", maxWidth: "440px", lineHeight: 1.8,
            opacity: 0, animation: "fadeUp 0.8s 0.8s forwards",
          }}>
            Web Developer & Designer.<br />
            Lulusan Teknik Jaringan Komputer<br />
            yang suka bikin hal keren dari kode.
          </p>

          <div style={{
            display: "flex", gap: "1rem", flexWrap: "wrap",
            opacity: 0, animation: "fadeUp 0.8s 1s forwards",
          }}>
            <button
              className="btn btn-accent"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              LIHAT PROYEK
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              HUBUNGI
            </button>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: "absolute", bottom: "-120px", right: "0",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
          opacity: 0, animation: "fadeUp 0.8s 1.3s forwards",
        }}>
          <span style={{
            fontFamily: "var(--font-m)", fontSize: "0.52rem",
            letterSpacing: "0.3em", color: "var(--fg-faint)",
            writingMode: "vertical-rl", textTransform: "uppercase",
          }}>
            Scroll Down
          </span>
          <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, var(--fg-faint), transparent)" }} />
        </div>
      </div>

      {/* Sticker */}
      <DraggableSticker
        text="OPEN TO WORK"
        initialX={typeof window !== "undefined" ? window.innerWidth * 0.72 : 800}
        initialY={220}
      />

      <style>{`
        @media (max-width: 768px) {
          #hero { padding: 0 1.2rem !important; padding-top: 90px !important; }
        }
      `}</style>
    </section>
  );
}