import About from "@/components/About";
import WhyAaroma from "@/components/WhyAaroma";
import BrandBanner from "@/components/BrandBanner";

export const metadata = {
  title: "Our Story | Aaroma",
  description:
    "Discover Aaroma's philosophy and our inspiration from the timeless traditions of Indian living.",
};

export default function AboutPage() {
  return (
    <main>

      <div className="pt-8">
        <About />
        <WhyAaroma />
        <BrandBanner />
      </div>

    </main>
  );
}
