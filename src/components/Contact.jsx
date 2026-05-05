// src/components/Contact.jsx
import { useState } from "react";

const socials = [
  { label: "INSTAGRAM", handle: "@srydesi.marbun",    url: "https://instagram.com/srydesi.marbun" },
  { label: "TIKTOK",    handle: "@srydesimarbun", url: "https://tiktok.com/@srydesimarbun"    },
  { label: "LINKEDIN",  handle: "Sry Desi Marbun",    url: "https://linkedin.com"  },
  { label: "EMAIL",     handle: "srydesi@email.com",  url: "mailto:srydesimastu@email.com" },
];

export default function Contact() {
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [formData, setFormData]           = useState({ name: "", email: "", message: "" });
  const [sent, setSent]                   = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const inputStyle = {
    width: "100%",
    background: "var(--bg-alt)",
    border: "1px solid var(--border)",
    borderRadius: 0,
    padding: "0.9rem 1rem",
    color: "var(--fg)",
    fontFamily: "var(--font-b)",
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.2s",
    display: "block",
    marginBottom: "0.85rem",
  };

 return (
    <>
      <section
        id="contact"
        style={{
          background: "var(--bg)",
          color: "var(--fg)",
          padding: "8rem 2rem 0",
          position: "relative",
          overflow: "hidden",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

          {/* Header */}
          <div style={{
            marginBottom: "4rem",
            borderBottom: "1px solid var(--border)",
            paddingBottom: "2rem",
          }}>
            <div style={{
              fontFamily: "var(--font-m)",
              fontSize: "0.6rem",
              letterSpacing: "0.3em",
              color: "var(--fg-faint)",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}>
              005 / Kontak
            </div>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "1rem",
            }}>
              <h2 style={{
                fontFamily: "var(--font-d)",
                fontSize: "clamp(2.5rem, 7vw, 6rem)",
                lineHeight: 0.9,
                letterSpacing: "0.02em",
                color: "var(--fg)",
              }}>
                HUBUNGI<br />
                <span style={{ color: "var(--accent)" }}>SAYA.</span>
              </h2>
              <p style={{
                fontFamily: "var(--font-b)",
                fontSize: "0.88rem",
                color: "var(--fg-muted)",
                maxWidth: "280px",
                lineHeight: 1.7,
              }}>
                Mau kolaborasi, bertanya, atau sekadar menyapa? Saya terbuka untuk berdiskusi.
              </p>
            </div>
          </div>

          {/* Body */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            paddingBottom: "6rem",
          }}>

            {/* LEFT — Socials */}
            <div>
              <div style={{
                fontFamily: "var(--font-m)",
                fontSize: "0.52rem",
                letterSpacing: "0.25em",
                color: "var(--fg-faint)",
                textTransform: "uppercase",
                marginBottom: "0",
              }}>
                Temukan Saya Di
              </div>

             {socials.map((s, i) => (
  <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" onMouseEnter={() => setHoveredSocial(i)} onMouseLeave={() => setHoveredSocial(null)} style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1.3rem 0",
      borderBottom: "1px solid var(--border)",
      textDecoration: "none",
      color: hoveredSocial === i ? "var(--bg-inv)" : "var(--fg-muted)",
      background: hoveredSocial === i ? "var(--accent)" : "transparent",
      paddingLeft:  hoveredSocial === i ? "1rem" : "0",
      paddingRight: hoveredSocial === i ? "1rem" : "0",
      margin:       hoveredSocial === i ? "0 -1rem" : "0",
      transition: "all 0.2s ease",
    }}
  >
    <div>
      <div style={{
        fontFamily: "var(--font-m)",
        fontSize: "0.48rem",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: hoveredSocial === i ? "var(--bg-inv)" : "var(--fg-faint)",
        marginBottom: "0.2rem",
      }}>
        {s.label}
      </div>
      <div style={{
        fontFamily: "var(--font-b)",
        fontSize: "1rem",
        fontWeight: "500",
        color: hoveredSocial === i ? "var(--bg-inv)" : "var(--fg)",
      }}>
        {s.handle}
      </div>
    </div>
    <span style={{
      fontFamily: "var(--font-m)",
      fontSize: "1.1rem",
      transition: "transform 0.2s",
      transform: hoveredSocial === i ? "translate(4px,-4px)" : "none",
      color: hoveredSocial === i ? "var(--bg-inv)" : "var(--fg-faint)",
    }}>
      ↗
    </span>
  </a>
))}
            </div>

            {/* RIGHT — Form */}
            <div>
              <div style={{
                fontFamily: "var(--font-m)",
                fontSize: "0.52rem",
                letterSpacing: "0.25em",
                color: "var(--fg-faint)",
                textTransform: "uppercase",
                marginBottom: "1.5rem",
                paddingBottom: "1rem",
                borderBottom: "1px solid var(--border)",
              }}>
                Kirim Pesan
              </div>

              {sent ? (
                <div style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderTop: "3px solid var(--accent)",
                  padding: "2.5rem",
                  textAlign: "center",
                }}>
                  <div style={{
                    fontFamily: "var(--font-d)",
                    fontSize: "2rem",
                    letterSpacing: "0.05em",
                    color: "var(--accent)",
                    marginBottom: "0.5rem",
                  }}>
                    PESAN TERKIRIM
                  </div>
                  <p style={{
                    fontFamily: "var(--font-b)",
                    fontSize: "0.9rem",
                    color: "var(--fg-muted)",
                    lineHeight: 1.6,
                  }}>
                    Terima kasih sudah menghubungi. Saya akan membalas secepatnya.
                  </p>
                </div>
              ) : (
                <>
                  <input
                    type="text"
                    placeholder="Nama Anda"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                    onBlur={(e)  => (e.target.style.borderColor = "var(--border)")}
                  />
                  <input
                    type="email"
                    placeholder="Alamat email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                    onBlur={(e)  => (e.target.style.borderColor = "var(--border)")}
                  />
                  <textarea
                    placeholder="Tulis pesan Anda..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                    onBlur={(e)  => (e.target.style.borderColor = "var(--border)")}
                  />
                  <button
                    onClick={handleSubmit}
                    style={{
                      width: "100%",
                      background: "var(--accent)",
                      color: "var(--bg-inv)",
                      border: "none",
                      fontFamily: "var(--font-m)",
                      fontSize: "0.65rem",
                      fontWeight: "700",
                      letterSpacing: "0.2em",
                      padding: "1.1rem",
                      cursor: "pointer",
                      textTransform: "uppercase",
                      transition: "transform 0.2s, box-shadow 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translate(-2px,-2px)";
                      e.currentTarget.style.boxShadow = "5px 5px 0 var(--border-s)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translate(0,0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    Kirim Pesan →
                  </button>
                  <p style={{
                    fontFamily: "var(--font-m)",
                    fontSize: "0.48rem",
                    color: "var(--fg-faint)",
                    letterSpacing: "0.1em",
                    marginTop: "1rem",
                    lineHeight: 1.6,
                  }}>
                    Biasanya saya membalas dalam 1–2 hari kerja.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            #contact > div > div:last-child {
              grid-template-columns: 1fr !important;
              gap: 3rem !important;
            }
          }
          input::placeholder, textarea::placeholder {
            color: var(--fg-faint);
            font-family: var(--font-b);
          }
        `}</style>
      </section>
    </>
  );
}