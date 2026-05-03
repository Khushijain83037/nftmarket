import Image from "next/image";

export default function CTASection() {
  return (
    <section style={{
      padding: "60px 40px",
      background: "#080811"
    }}>
      <div style={{
        maxWidth: "1100px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "60px", alignItems: "center"
      }} className="cta-grid">

        {/* Left: Blue wave image */}
        <div style={{
          borderRadius: "16px", overflow: "hidden",
          boxShadow: "0 20px 60px rgba(37,99,235,0.25)",
          border: "1px solid rgba(37,99,235,0.2)"
        }}>
          <Image
            src="/cta-bg.png"
            alt="Join Community"
            width={500} height={400}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>

        {/* Right: Text + CTA */}
        <div>
          <h2 style={{
            fontSize: "clamp(26px, 3.5vw, 40px)", fontWeight: 800,
            color: "white", lineHeight: 1.2, marginBottom: "28px",
            letterSpacing: "-0.02em"
          }}>
            Join The Community<br />
            And Get The Best NFT<br />
            Collection
          </h2>

          <button style={{
            background: "#7c3aed", color: "white",
            border: "none", borderRadius: "8px",
            padding: "13px 32px", cursor: "pointer",
            fontSize: 12, fontWeight: 700, letterSpacing: "0.08em",
            textTransform: "uppercase", transition: "all 0.2s",
            boxShadow: "0 8px 30px rgba(124,58,237,0.4)"
          }}>JOIN COMMUNITY</button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cta-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
