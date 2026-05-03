import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BitcoinArtwork from "@/components/BitcoinArtwork";
import TrendingSection from "@/components/TrendingSection";
import PopularArtists from "@/components/PopularArtists";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ background: "#080811", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <BitcoinArtwork />
      <TrendingSection />
      <PopularArtists />
      <CTASection />
      <Footer />
    </main>
  );
}
