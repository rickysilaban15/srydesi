import { useEffect, useRef, useState } from "react";
import "./styles/globals.css";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar   from "./components/Navbar";
import Hero     from "./components/Hero";
import About    from "./components/About";
import Projects from "./components/Projects";
import Skills   from "./components/Skills";
import Gallery  from "./components/Gallery";
import Contact  from "./components/Contact";
import Footer   from "./components/Footer";
import Marquee  from "./components/Marquee";

// ── Loader ────────────────────────────────────────────────────────────────────
function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving]   = useState(false);

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(iv);
          setTimeout(() => {
            setLeaving(true);
            setTimeout(onDone, 600);
          }, 200);
          return 100;
        }
        return Math.min(p + Math.random() * 18, 100);
      });
    }, 80);
    return () => clearInterval(iv);
  }, [onDone]);

  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "#0a0a0a",
      zIndex: 9999,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      opacity:   leaving ? 0 : 1,
      transform: leaving ? "translateY(-20px)" : "none",
      transition: "opacity 0.6s ease, transform 0.6s ease",
    }}>
      <div style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "clamp(2.5rem, 10vw, 7rem)",
        color: "#e8ff47",
        letterSpacing: "0.08em",
        marginBottom: "3rem",
        animation: "pulse 1s ease-in-out infinite",
        textAlign: "center",
        padding: "0 1rem",
      }}>
        Sry Desi Marbun
      </div>
      <div style={{ width: "200px", height: "2px", background: "#222", position: "relative" }}>
        <div style={{
          position: "absolute", top: 0, left: 0, bottom: 0,
          width: `${Math.min(progress, 100)}%`,
          background: "#e8ff47",
          transition: "width 0.1s ease",
        }} />
      </div>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: "0.6rem",
        color: "#444",
        letterSpacing: "0.3em",
        marginTop: "1rem",
      }}>
        {Math.min(Math.round(progress), 100)}%
      </div>
    </div>
  );
}

// ── Custom Cursor ─────────────────────────────────────────────────────────────
function Cursor() {
  const cursorRef   = useRef(null);
  const followerRef = useRef(null);
  const pos         = useRef({ x: 0, y: 0 });
  const fol         = useRef({ x: 0, y: 0 });
  const rafRef      = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top  = e.clientY + "px";
      }
    };
    const animate = () => {
      fol.current.x += (pos.current.x - fol.current.x) * 0.12;
      fol.current.y += (pos.current.y - fol.current.y) * 0.12;
      if (followerRef.current) {
        followerRef.current.style.left = fol.current.x + "px";
        followerRef.current.style.top  = fol.current.y + "px";
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    window.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef}   className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <ThemeProvider>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Cursor />
      <div style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}>
        <Navbar />
        <Hero />

        <Marquee
          items={["WEB DEVELOPER", "TKJ GRADUATE", "OPEN TO WORK", "PEKANBARU PRIDE", "REACT JS"]}
          speed={25}
        />

        <About />

        <Marquee
          items={["NEXT LEVEL CODE", "SMK BISA", "FULL STACK JOURNEY", "BUILD COOL STUFF", "KEEP LEARNING"]}
          speed={20}
          reverse
          accent
        />

        <Projects />

        <Marquee
          items={["HTML CSS JS", "REACT PHP MYSQL", "GIT GITHUB", "FIGMA DESIGN", "ALWAYS LEARNING"]}
          speed={30}
        />

        <Skills />

        <Gallery />

        <Contact />

        <Marquee
          items={["TERIMA KASIH SUDAH MAMPIR", "LETS BUILD SOMETHING GREAT", "HIRE ME TODAY", "SMK BISA"]}
          speed={22}
          accent
        />

        <Footer />
      </div>
    </ThemeProvider>
  );
}