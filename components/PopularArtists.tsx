"use client";
import Image from "next/image";

const artists = [
  { name: "Ferhat Deniz", img: "/artist-ferhat.png" },
  { name: "Sebastian", img: "/artist-sebastian.png" },
  { name: "Javier Miranda", img: "/artist-miranda.png" },
  { name: "Erick Butler", img: "/artist-erick.png" },
];

export default function PopularArtists() {
  return (
    <section style={{
      padding: "60px 40px 80px",
      background: "#080811",
      position: "relative", overflow: "hidden"
    }}>
      {/* Purple glow bottom right */}
      <div style={{
        position: "absolute", right: -50, bottom: 0,
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(88,28,135,0.35) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", marginBottom: "36px", flexWrap: "wrap", gap: 16
        }}>
          <h2 style={{
            fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 800,
            color: "white", letterSpacing: "-0.02em"
          }}>Popular Artists</h2>

          <button style={{
            background: "transparent", color: "white",
            border: "1.5px solid rgba(255,255,255,0.3)", borderRadius: "8px",
            padding: "9px 20px", cursor: "pointer",
            fontSize: 13, fontWeight: 600, display: "inline-flex",
            alignItems: "center", gap: "8px", transition: "all 0.2s"
          }}>
            View all Artists
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </button>
        </div>

        {/* Artist grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "24px"
        }} className="artists-grid">
          {artists.map(artist => (
            <div key={artist.name} style={{
              display: "flex", flexDirection: "column",
              alignItems: "center", gap: "12px", cursor: "pointer"
            }}>
              {/* Avatar with gradient ring */}
              <div style={{
                width: 88, height: 88, borderRadius: "50%",
                padding: "3px",
                background: "linear-gradient(135deg, #7c3aed, #ec4899)",
                transition: "transform 0.2s"
              }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = "scale(1.05)"}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"}
              >
                <div style={{
                  width: "100%", height: "100%", borderRadius: "50%",
                  overflow: "hidden", background: "#111",
                  position: "relative"
                }}>
                  <Image src={artist.img} alt={artist.name} fill style={{ objectFit: "cover" }} />
                </div>
              </div>
              <span style={{
                fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.85)",
                textAlign: "center"
              }}>{artist.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .artists-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
