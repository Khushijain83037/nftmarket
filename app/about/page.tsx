"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function AboutPage() {
  const team = [
    { name: "Ferhat Deniz", role: "Founder & CEO", img: "/artist-ferhat.png" },
    { name: "Sebastian", role: "Lead Designer", img: "/artist-sebastian.png" },
    { name: "Javier Miranda", role: "Head of Engineering", img: "/artist-miranda.png" },
    { name: "Erick Butler", role: "Community Lead", img: "/artist-erick.png" },
  ];

  return (
    <main style={{ background: "#080811", minHeight: "100vh" }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        paddingTop: "140px", paddingBottom: "80px",
        padding: "140px 40px 80px",
        background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(88,28,135,0.4) 0%, transparent 70%)",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <div style={{
            display: "inline-block", background: "rgba(124,58,237,0.15)",
            border: "1px solid rgba(124,58,237,0.3)", borderRadius: "50px",
            padding: "6px 18px", fontSize: 12, color: "#a855f7",
            letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "24px"
          }}>About NFTme</div>
          <h1 style={{
            fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800,
            color: "white", lineHeight: 1.1, marginBottom: "20px",
            letterSpacing: "-0.02em"
          }}>
            The World&apos;s Premier<br />NFT Marketplace
          </h1>
          <p style={{
            fontSize: 16, color: "rgba(255,255,255,0.5)",
            lineHeight: 1.8, fontWeight: 400
          }}>
            NFTme was founded in 2021 with a mission to make digital ownership accessible to everyone. We&apos;ve built a platform where artists can monetize their work and collectors can discover extraordinary pieces.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "60px 40px" }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: "24px"
        }} className="about-stats">
          {[
            { value: "240K+", label: "Digital Artworks" },
            { value: "100K+", label: "Active Artists" },
            { value: "$8.4M+", label: "Total Volume" },
            { value: "180+", label: "Countries" },
          ].map(({ value, label }) => (
            <div key={label} style={{
              background: "rgba(17,17,34,0.8)", border: "1px solid rgba(124,58,237,0.2)",
              borderRadius: "16px", padding: "32px 24px", textAlign: "center"
            }}>
              <div style={{ fontSize: "clamp(28px,3vw,40px)", fontWeight: 800, color: "white", marginBottom: 8 }}>{value}</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.45)" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section style={{ padding: "60px 40px" }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "60px", alignItems: "center"
        }} className="about-mission">
          <div style={{ borderRadius: "16px", overflow: "hidden" }}>
            <Image src="/hero-astronaut.png" alt="Mission" width={500} height={400} style={{ width: "100%", height: "auto" }} />
          </div>
          <div>
            <h2 style={{ fontSize: "clamp(28px,3.5vw,40px)", fontWeight: 800, color: "white", marginBottom: "20px", letterSpacing: "-0.02em" }}>
              Our Mission
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: "20px" }}>
              We believe in a world where artists are fairly compensated and collectors can truly own their digital assets. NFTme provides the infrastructure and community to make this possible.
            </p>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>
              With blockchain technology at our core, every transaction is transparent, secure, and immutable. Your digital ownership is guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "60px 40px 100px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px,3.5vw,40px)", fontWeight: 800, color: "white", marginBottom: "40px", letterSpacing: "-0.02em" }}>
            Meet The Team
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px" }} className="team-grid">
            {team.map(member => (
              <div key={member.name} style={{
                background: "rgba(17,17,34,0.8)", border: "1px solid rgba(124,58,237,0.15)",
                borderRadius: "16px", padding: "28px 20px", textAlign: "center"
              }}>
                <div style={{
                  width: 80, height: 80, borderRadius: "50%", margin: "0 auto 16px",
                  padding: "2px", background: "linear-gradient(135deg,#7c3aed,#ec4899)"
                }}>
                  <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", position: "relative", background: "#111" }}>
                    <Image src={member.img} alt={member.name} fill style={{ objectFit: "cover" }} />
                  </div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "white", marginBottom: 4 }}>{member.name}</div>
                <div style={{ fontSize: 12, color: "#7c3aed" }}>{member.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .about-stats { grid-template-columns: repeat(2,1fr) !important; }
          .about-mission { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 480px) {
          .about-stats { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
