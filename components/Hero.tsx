import Image from "next/image";

export default function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse 80% 70% at 60% 40%, #3b0764 0%, #1e0533 30%, #080811 65%)",
      position: "relative", overflow: "hidden",
      paddingTop: "70px"
    }}>
      <div style={{
        maxWidth: "1100px", margin: "0 auto",
        padding: "80px 40px 60px",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        alignItems: "center", gap: "40px", minHeight: "calc(100vh - 70px)"
      }} className="hero-grid">

        {/* LEFT */}
        <div>
          <h1 style={{
            fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800,
            lineHeight: 1.12, color: "white", marginBottom: "18px",
            letterSpacing: "-0.02em"
          }}>
            Discover Rare<br />
            Collections Of<br />
            Art & NFT&apos;s
          </h1>

          <p style={{
            fontSize: 14, color: "rgba(255,255,255,0.6)",
            marginBottom: "36px", lineHeight: 1.6, fontWeight: 400
          }}>
            Create, Explore, &amp; Collect Digital Art NFTs
          </p>

          <button style={{
            background: "#7c3aed", color: "white",
            border: "none", borderRadius: "8px",
            padding: "13px 32px", cursor: "pointer",
            fontSize: 13, fontWeight: 700, letterSpacing: "0.08em",
            textTransform: "uppercase", transition: "all 0.2s",
            boxShadow: "0 8px 30px rgba(124,58,237,0.4)"
          }}>EXPLORE</button>

          {/* Stats */}
          <div style={{
            display: "flex", gap: "48px", marginTop: "80px", flexWrap: "wrap"
          }}>
            {[
              { value: "32k+", label: "Artwork" },
              { value: "20k+", label: "Auctions" },
              { value: "10k+", label: "Artists" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div style={{ fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 800, color: "white", lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 5, fontWeight: 400 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — two tilted bid cards */}
        <div style={{ position: "relative", height: "420px" }} className="hero-cards">

          {/* Back card - blue liquid */}
          <div className="float-card-1" style={{
            position: "absolute", top: "30px", left: "10px", zIndex: 1,
            width: "200px", borderRadius: "16px", overflow: "hidden",
            boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
            border: "1px solid rgba(255,255,255,0.1)"
          }}>
            <div style={{ position: "relative", height: "200px" }}>
              <Image src="/hero-card-1.png" alt="NFT" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{
              background: "rgba(107,70,193,0.85)", backdropFilter: "blur(10px)",
              padding: "12px"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: "50%", overflow: "hidden",
                    position: "relative", border: "1.5px solid rgba(255,255,255,0.4)"
                  }}>
                    <Image src="/nft-art.png" alt="Laura" fill style={{ objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "white" }}>Laura</div>
                    <div style={{ fontSize: 9, color: "rgba(255,255,255,0.55)" }}>0.21 Weth</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 8, color: "rgba(255,255,255,0.55)" }}>Remaining Time</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "white" }}>18h : 57m : 14s</div>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 8, color: "rgba(255,255,255,0.55)" }}>Current Bid</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "white" }}>⬡ 2.8 ETH</div>
                </div>
              </div>
            </div>
          </div>

          {/* Front card - colorful art */}
          <div className="float-card-2" style={{
            position: "absolute", top: "20px", right: "0px", zIndex: 2,
            width: "210px", borderRadius: "16px", overflow: "hidden",
            boxShadow: "0 25px 60px rgba(0,0,0,0.7)",
            border: "1px solid rgba(255,255,255,0.15)"
          }}>
            <div style={{ position: "relative", height: "210px" }}>
              <Image src="/hero-card-2.png" alt="NFT" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{
              background: "rgba(107,70,193,0.9)", backdropFilter: "blur(10px)",
              padding: "12px"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: "50%", overflow: "hidden",
                    position: "relative", border: "1.5px solid rgba(255,255,255,0.4)"
                  }}>
                    <Image src="/nft-art.png" alt="Laura" fill style={{ objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "white" }}>Laura</div>
                    <div style={{ fontSize: 9, color: "rgba(255,255,255,0.55)" }}>0.21 Weth</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 8, color: "rgba(255,255,255,0.55)" }}>Remaining Time</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "white" }}>18h : 57m : 14s</div>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 8, color: "rgba(255,255,255,0.55)" }}>Current Bid</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "white" }}>⬡ 2.8 ETH</div>
                </div>
                <button style={{
                  background: "white", color: "#1a1a24",
                  border: "none", borderRadius: "6px",
                  padding: "6px 12px", cursor: "pointer",
                  fontSize: 9, fontWeight: 700, letterSpacing: "0.05em"
                }}>PLACE A BID</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; padding: 60px 24px 40px !important; }
          .hero-cards { display: none; }
        }
        @media (max-width: 480px) {
          .hero-grid { padding: 50px 20px 40px !important; }
        }
      `}</style>
    </section>
  );
}
