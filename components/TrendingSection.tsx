"use client";
import Image from "next/image";

const nfts = [
  { id: 1, name: "Sebastian", collection: "Golden Flower", eth: "2.3", img: "/nft-sebastian.png", col: "left" },
  { id: 2, name: "Ferhat Deniz", collection: "Golden Flower", eth: "2.3", img: "/nft-ferhat.png", col: "right" },
  { id: 3, name: "Javier Miranda", collection: "Golden Flower", eth: "2.3", img: "/nft-miranda.png", col: "left" },
  { id: 4, name: "Polina Kondrashova", collection: "Golden Flower", eth: "2.3", img: "/nft-polina.png", col: "right" },
  { id: 5, name: "Milad Fakurian", collection: "Golden Flower", eth: "2.3", img: "/nft-milad.png", col: "left" },
  { id: 6, name: "Erick Butler", collection: "Golden Flower", eth: "2.3", img: "/nft-erick.png", col: "right" },
];

function NFTCard({ nft }: { nft: typeof nfts[0] }) {
  return (
    <div style={{
      background: "#111122",
      borderRadius: "12px", overflow: "hidden",
      border: "1px solid rgba(255,255,255,0.06)",
      transition: "all 0.3s", cursor: "pointer"
    }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(124,58,237,0.4)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.border = "1px solid rgba(255,255,255,0.06)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
      }}
    >
      {/* Header */}
      <div style={{
        padding: "14px 16px 10px",
        display: "flex", justifyContent: "space-between", alignItems: "flex-start"
      }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "white", marginBottom: 2 }}>{nft.name}</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontWeight: 400 }}>{nft.collection}</div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#7c3aed" }}>{nft.eth} ETH</div>
      </div>

      {/* Image */}
      <div style={{ position: "relative", height: "180px" }}>
        <Image src={nft.img} alt={nft.name} fill style={{ objectFit: "cover" }} />
      </div>
    </div>
  );
}

export default function TrendingSection() {
  const leftNFTs = nfts.filter(n => n.col === "left");
  const rightNFTs = nfts.filter(n => n.col === "right");

  return (
    <section style={{
      padding: "80px 40px",
      background: "linear-gradient(180deg, #080811 0%, #0a0618 50%, #080811 100%)",
      position: "relative", overflow: "hidden"
    }}>
      {/* Purple glow left */}
      <div style={{
        position: "absolute", left: -100, top: "30%",
        width: 400, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(88,28,135,0.4) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800,
            color: "white", marginBottom: "12px", letterSpacing: "-0.02em"
          }}>Trending This Week</h2>
          <p style={{
            fontSize: 13, color: "rgba(255,255,255,0.4)", maxWidth: "340px", lineHeight: 1.7
          }}>
            Lorem ipsum dolor sit amet, consectetur dolore adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Staggered two-column grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px"
        }} className="trending-grid">
          {/* Left column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", paddingTop: "40px" }}>
            {leftNFTs.map(nft => <NFTCard key={nft.id} nft={nft} />)}
          </div>
          {/* Right column - offset down */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {rightNFTs.map(nft => <NFTCard key={nft.id} nft={nft} />)}
          </div>
        </div>

        {/* Explore More */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "32px" }}>
          <button style={{
            background: "transparent", color: "white",
            border: "1.5px solid rgba(255,255,255,0.3)", borderRadius: "8px",
            padding: "10px 24px", cursor: "pointer",
            fontSize: 13, fontWeight: 600, display: "inline-flex",
            alignItems: "center", gap: "8px", transition: "all 0.2s"
          }}>
            Explore More
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .trending-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
