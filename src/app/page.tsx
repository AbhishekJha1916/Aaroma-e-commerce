import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import About from "@/components/About";
import WhyAaroma from "@/components/WhyAaroma";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandBanner from "@/components/BrandBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Collections />
      <FeaturedProducts />
      <BrandBanner />
      <About />
      <WhyAaroma />
      <Footer />
    </main>
  );
}