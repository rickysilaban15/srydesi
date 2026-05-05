import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";

const navLinks = ["ABOUT", "PROJECTS", "SKILLS", "GALLERY", "CONTACT"];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 2rem", height: "64px",
        background: scrolled ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--nav-border)" : "none",
        transition: "all 0.4s ease",
      }}>
        {/* Logo */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ cursor: "pointer",
 userSelect: "none", lineHeight: 1.1 }}
        >
          <div style={{
            fontFamily: "var(--font-d)",
            fontSize: "1.4rem",
            letterSpacing: "0.08em",
            color: "var(--accent)",
          }}>
            Sry Desi Marbun
          </div>
          <div style={{
            fontFamily: "var(--font-m)",
            fontSize: "0.42rem",
            letterSpacing: "0.22em",
            color: "var(--fg-muted)",
          }}>
            Parlilitan Baringan, Sumatra Utara
          </div>
        </div>

        {/* Desktop links */}
        <div className="nav-desktop" style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                background: "none", border: "none",
                color: "var(--fg)", fontFamily: "var(--font-m)",
                fontSize: "0.65rem", letterSpacing: "0.15em",
                cursor: "pointer",
 padding: "0.4rem 0", transition: "color 0.2s",
              }}
              onMouseEnter={e => e.target.style.color = "var(--accent)"}
              onMouseLeave={e => e.target.style.color = "var(--fg)"}
            >
              {link}
            </button>
          ))}

          {/* Dark / Light toggle */}
          <button
            onClick={toggle}
            title={dark ? "Switch to Light" : "Switch to Dark"}
            style={{
              background: "none",
              border: "1.5px solid var(--border-s)",
              color: "var(--fg)",
              fontFamily: "var(--font-m)",
              fontSize: "0.6rem",
              letterSpacing: "0.12em",
              padding: "0.4rem 0.9rem",
              cursor: "pointer",

              transition: "border-color 0.2s, color 0.2s",
              display: "flex", alignItems: "center", gap: "0.4rem",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-s)"; e.currentTarget.style.color = "var(--fg)"; }}
          >
            {dark ? "LIGHT" : "DARK"}
          </button>

          {/* Hire Me */}
          <button
            onClick={() => scrollTo("CONTACT")}
            style={{
              background: "var(--accent)", color: "var(--bg-inv)",
              border: "none", fontFamily: "var(--font-m)",
              fontSize: "0.62rem", fontWeight: "700",
              letterSpacing: "0.15em", padding: "0.5rem 1.2rem",
              cursor: "pointer",
 transition: "transform 0.2s, background 0.2s",
            }}
            onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"}
          >
            HIRE ME
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="nav-burger"
          onClick={() => setMenuOpen(o => !o)}
          style={{
            display: "none", background: "none", border: "none",
            cursor: "pointer",
 flexDirection: "column", gap: "5px", padding: "4px",
          }}
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: "block", width: "24px", height: "2px",
              background: menuOpen && i === 1 ? "transparent" : "var(--accent)",
              transition: "all 0.3s",
              transform: menuOpen
                ? i === 0 ? "rotate(45deg) translate(5px, 5px)"
                : i === 2 ? "rotate(-45deg) translate(5px, -5px)"
                : "none"
                : "none",
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        background: "var(--bg)", zIndex: 999,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: "2.5rem",
        transform: menuOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.4s cubic-bezier(0.77,0,0.18,1)",
      }}>
        {navLinks.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            style={{
              background: "none", border: "none",
              color: "var(--fg)", fontFamily: "var(--font-d)",
              fontSize: "3rem", letterSpacing: "0.1em",
              cursor: "pointer",
 transition: "color 0.2s",
            }}
            onMouseEnter={e => e.target.style.color = "var(--accent)"}
            onMouseLeave={e => e.target.style.color = "var(--fg)"}
          >
            {link}
          </button>
        ))}
        <button
          onClick={toggle}
          style={{
            background: "none", border: "1.5px solid var(--border-s)",
            color: "var(--fg)", fontFamily: "var(--font-m)",
            fontSize: "0.8rem", letterSpacing: "0.15em",
            padding: "0.6rem 2rem", cursor: "pointer",

          }}
        >
          {dark ? "LIGHT MODE" : "DARK MODE"}
        </button>
        <button
          onClick={() => scrollTo("CONTACT")}
          style={{
            background: "var(--accent)", color: "var(--bg-inv)",
            border: "none", fontFamily: "var(--font-d)",
            fontSize: "2rem", letterSpacing: "0.1em",
            padding: "0.8rem 3rem", cursor: "pointer",

          }}
        >
          HIRE ME
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-burger  { display: flex !important; }
          nav { padding: 0 1.2rem !important; }
        }
      `}</style>
    </>
  );
}