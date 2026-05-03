"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
        padding: "0 40px", height: "70px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(8,8,17,0.0)",
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontSize: 16, fontWeight: 700
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "40px", alignItems: "center" }} className="nav-links">
          {[
            { label: "About us", href: "/about" },
            { label: "Features", href: "/features" },
            { label: "Pricing", href: "/pricing" },
          ].map(({ label, href }) => (
            <Link key={label} href={href} style={{
              color: "rgba(255,255,255,0.85)", textDecoration: "none",
              fontSize: 14, fontWeight: 400, letterSpacing: "0.01em",
              transition: "color 0.2s"
            }}>{label}</Link>
          ))}
          <button style={{
            background: "transparent", color: "white",
            border: "1.5px solid rgba(255,255,255,0.6)", borderRadius: "8px",
            padding: "8px 20px", cursor: "pointer",
            fontSize: 13, fontWeight: 500, transition: "all 0.2s",
            letterSpacing: "0.02em"
          }}>Connect Wallet</button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger"
          style={{ background: "none", border: "none", color: "white", cursor: "pointer", fontSize: 22, display: "none" }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 70, left: 0, right: 0, zIndex: 998,
          background: "#0d0d1a", padding: "24px 32px",
          borderBottom: "1px solid rgba(123,94,167,0.2)",
          display: "flex", flexDirection: "column", gap: "20px"
        }}>
          {["About us", "Features", "Pricing"].map(label => (
            <Link key={label} href={`/${label.toLowerCase().replace(" ", "-")}`}
              onClick={() => setMenuOpen(false)}
              style={{ color: "white", textDecoration: "none", fontSize: 16, fontWeight: 500 }}
            >{label}</Link>
          ))}
          <button style={{
            background: "transparent", color: "white",
            border: "1.5px solid rgba(255,255,255,0.5)", borderRadius: "8px",
            padding: "10px 24px", cursor: "pointer", fontSize: 14, fontWeight: 500
          }}>Connect Wallet</button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </>
  );
}
