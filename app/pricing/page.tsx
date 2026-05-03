"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plans = [
  {
    name: "Explorer",
    price: "Free",
    sub: "Forever",
    color: "rgba(17,17,34,0.8)",
    border: "rgba(124,58,237,0.15)",
    btnStyle: "outline",
    features: ["Browse all NFTs", "Create up to 5 NFTs/month", "Basic analytics", "Community access", "Standard support"],
  },
  {
    name: "Creator",
    price: "$19",
    sub: "per month",
    color: "linear-gradient(135deg, rgba(88,28,135,0.6), rgba(124,58,237,0.3))",
    border: "rgba(124,58,237,0.5)",
    btnStyle: "filled",
    badge: "Most Popular",
    features: ["Everything in Explorer", "Unlimited NFT creation", "Advanced analytics", "Featured listings", "Priority support", "Lower 1.5% fees"],
  },
  {
    name: "Studio",
    price: "$49",
    sub: "per month",
    color: "rgba(17,17,34,0.8)",
    border: "rgba(124,58,237,0.15)",
    btnStyle: "outline",
    features: ["Everything in Creator", "Custom storefront", "API access", "Bulk minting tools", "Dedicated manager", "Zero platform fees"],
  },
];

export default function PricingPage() {
  return (
    <main style={{ background: "#080811", minHeight: "100vh" }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        padding: "140px 40px 80px", textAlign: "center",
        background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(88,28,135,0.4) 0%, transparent 70%)"
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div style={{
            display: "inline-block", background: "rgba(124,58,237,0.15)",
            border: "1px solid rgba(124,58,237,0.3)", borderRadius: "50px",
            padding: "6px 18px", fontSize: 12, color: "#a855f7",
            letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "24px"
          }}>Pricing</div>
          <h1 style={{
            fontSize: "clamp(36px,5vw,56px)", fontWeight: 800,
            color: "white", lineHeight: 1.1, marginBottom: "16px",
            letterSpacing: "-0.02em"
          }}>Simple, Transparent Pricing</h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
            Choose the plan that fits your creative journey. Upgrade or downgrade at any time.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section style={{ padding: "20px 40px 100px" }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(3,1fr)",
          gap: "24px", alignItems: "start"
        }} className="pricing-grid">
          {plans.map(plan => (
            <div key={plan.name} style={{
              background: plan.color, border: `1px solid ${plan.border}`,
              borderRadius: "20px", padding: "36px 28px",
              position: "relative", transition: "transform 0.2s"
            }}>
              {plan.badge && (
                <div style={{
                  position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                  background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                  borderRadius: "50px", padding: "4px 18px",
                  fontSize: 11, fontWeight: 700, color: "white", letterSpacing: "0.05em",
                  whiteSpace: "nowrap"
                }}>{plan.badge}</div>
              )}

              <div style={{ marginBottom: "28px" }}>
                <div style={{ fontSize: 13, color: "#a855f7", fontWeight: 600, marginBottom: 8, letterSpacing: "0.05em", textTransform: "uppercase" }}>{plan.name}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontSize: "clamp(36px,4vw,48px)", fontWeight: 800, color: "white" }}>{plan.price}</span>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>/{plan.sub}</span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: "50%",
                      background: "rgba(124,58,237,0.3)", border: "1px solid rgba(124,58,237,0.5)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 10, color: "#a855f7", flexShrink: 0
                    }}>✓</div>
                    <span style={{ fontSize: 14, color: "rgba(255,255,255,0.65)" }}>{f}</span>
                  </div>
                ))}
              </div>

              <button style={{
                width: "100%",
                background: plan.btnStyle === "filled" ? "linear-gradient(135deg,#7c3aed,#a855f7)" : "transparent",
                color: "white",
                border: plan.btnStyle === "filled" ? "none" : "1.5px solid rgba(255,255,255,0.3)",
                borderRadius: "10px", padding: "14px",
                cursor: "pointer", fontSize: 14, fontWeight: 700,
                letterSpacing: "0.03em", transition: "all 0.2s",
                boxShadow: plan.btnStyle === "filled" ? "0 8px 30px rgba(124,58,237,0.35)" : "none"
              }}>
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div style={{ maxWidth: "700px", margin: "80px auto 0" }}>
          <h2 style={{ fontSize: "clamp(24px,3vw,32px)", fontWeight: 800, color: "white", marginBottom: "32px", textAlign: "center" }}>
            Frequently Asked Questions
          </h2>
          {[
            { q: "What are the platform fees?", a: "Creator plan charges 1.5% per sale. Studio plan has zero platform fees. Explorer plan charges a standard 2.5% fee." },
            { q: "Can I change my plan anytime?", a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle." },
            { q: "What cryptocurrencies are supported?", a: "We support ETH, WETH, USDC, and several other ERC-20 tokens for transactions on the platform." },
          ].map(({ q, a }) => (
            <div key={q} style={{
              background: "rgba(17,17,34,0.6)", border: "1px solid rgba(124,58,237,0.15)",
              borderRadius: "12px", padding: "20px 24px", marginBottom: "12px"
            }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: "white", marginBottom: 8 }}>{q}</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{a}</div>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .pricing-grid { grid-template-columns: 1fr !important; max-width: 400px; margin: 0 auto; }
        }
      `}</style>
    </main>
  );
}
