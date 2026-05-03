import Image from "next/image";

export default function BitcoinArtwork() {
  return (
    <section style={{
      background: "linear-gradient(180deg, #080811 0%, #0d0820 50%, #080811 100%)",
      padding: "80px 40px"
    }}>
      <div style={{
        maxWidth: "1100px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "60px", alignItems: "center"
      }} className="btc-grid">

        {/* Left: Image */}
        <div style={{
          position: "relative", borderRadius: "16px", overflow: "hidden",
          boxShadow: "0 30px 80px rgba(124,58,237,0.3)",
          border: "1px solid rgba(124,58,237,0.2)"
        }}>
          <Image
            src="/hero-astronaut.png"
            alt="Bitcoin Art Work"
            width={500} height={480}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>

        {/* Right: Info */}
        <div>
          <h2 style={{
            fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 800,
            color: "white", lineHeight: 1.15, marginBottom: "8px",
            letterSpacing: "-0.02em"
          }}>
            Bitcoin<br />Art Work
          </h2>

          <p style={{ fontSize: 13, color: "#7c3aed", marginBottom: "40px", fontWeight: 500 }}>
            Created by <span style={{ textDecoration: "underline", cursor: "pointer" }}>Jonathan Borba</span>
          </p>

          {/* Bid info */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "24px", marginBottom: "32px"
          }}>
            <div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 6, fontWeight: 400 }}>Current Bid</div>
              <div style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 800, color: "white", lineHeight: 1 }}>1.09 ETH</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>$1,836</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 6, fontWeight: 400 }}>Auction Ends In</div>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-end" }}>
                {[["18", "Hours"], ["57", "Minutes"], ["14", "Seconds"]].map(([val, unit]) => (
                  <div key={unit} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 800, color: "white", lineHeight: 1 }}>{val}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{unit}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* View Art Work button */}
          <button style={{
            background: "transparent", color: "white",
            border: "1.5px solid rgba(255,255,255,0.4)", borderRadius: "8px",
            padding: "12px 28px", cursor: "pointer",
            fontSize: 14, fontWeight: 600, display: "inline-flex",
            alignItems: "center", gap: "8px", transition: "all 0.2s"
          }}>
            View Art Work
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .btc-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
