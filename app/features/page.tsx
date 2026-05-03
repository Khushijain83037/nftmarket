"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  { icon: "🔐", title: "Secure Ownership", desc: "Every NFT is backed by blockchain technology, ensuring verifiable and immutable ownership records." },
  { icon: "⚡", title: "Instant Transactions", desc: "Lightning-fast minting and trading with minimal gas fees on our optimized smart contracts." },
  { icon: "🎨", title: "Creator Tools", desc: "Powerful tools to create, customize, and launch your NFT collections with no coding required." },
  { icon: "📊", title: "Analytics Dashboard", desc: "Real-time insights on your collection's performance, sales history, and market trends." },
  { icon: "🌍", title: "Global Marketplace", desc: "Reach collectors from 180+ countries with multi-currency support and localized experiences." },
  { icon: "🤝", title: "Royalty System", desc: "Earn automatic royalties on every secondary sale. Set your own royalty percentage up to 10%." },
];

export default function FeaturesPage() {
  return (
    <main style={{ background: "#080811", minHeight: "100vh" }}>
      <Navbar />

      <section style={{
        padding: "140px 40px 80px", textAlign: "center",
        background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(88,28,135,0.4) 0%, transparent 70%)"
      }}>
        <div style={{ maxWidth: "650px", margin: "0 auto" }}>
          <div style={{
            display: "inline-block", background: "rgba(124,58,237,0.15)",
            border: "1px solid rgba(124,58,237,0.3)", borderRadius: "50px",
            padding: "6px 18px", fontSize: 12, color: "#a855f7",
            letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "24px"
          }}>Features</div>
          <h1 style={{
            fontSize: "clamp(36px,5vw,56px)", fontWeight: 800,
            color: "white", lineHeight: 1.1, marginBottom: "16px", letterSpacing: "-0.02em"
          }}>Everything You Need to Succeed</h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
            NFTme is packed with powerful features to help artists create and collectors discover extraordinary digital assets.
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 40px 100px" }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(3,1fr)",
          gap: "24px"
        }} className="features-grid">
          {features.map(f => (
            <div key={f.title} style={{
              background: "rgba(17,17,34,0.8)", border: "1px solid rgba(124,58,237,0.15)",
              borderRadius: "16px", padding: "32px 28px",
              transition: "all 0.3s", cursor: "default"
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(124,58,237,0.4)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(88,28,135,0.15)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(124,58,237,0.15)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(17,17,34,0.8)";
              }}
            >
              <div style={{ fontSize: 36, marginBottom: "16px" }}>{f.icon}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "white", marginBottom: "10px" }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) { .features-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 480px) and (max-width: 768px) { .features-grid { grid-template-columns: repeat(2,1fr) !important; } }
      `}</style>
    </main>
  );
}
