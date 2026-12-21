import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import About from "@/components/About";
import WhyAaroma from "@/components/WhyAaroma";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandBanner from "@/components/BrandBanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <Collections />
      <FeaturedProducts />
      <BrandBanner />
      <About />
      <WhyAaroma />
    </main>
  );
}