
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function BrandBanner() {
  return (
    <section className="px-6 py-12 md:py-16">
      <div className="relative mx-auto max-w-7xl overflow-hidden bg-primary px-8 py-16 text-center md:px-16 md:py-24">

        {/* Decorative elements */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#B8955A]/20" />
        <div className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full border border-[#B8955A]/20" />

        <div className="relative mx-auto max-w-2xl">
          <Sparkles
            size={26}
            strokeWidth={1.2}
            className="mx-auto mb-7 text-accent"
          />

          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#D2B989]">
            A Little More Meaning in Every Day
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#F8F5EF] md:text-6xl">
            Make Every Moment
            <span className="block italic text-[#D2B989]">
              Feel Special.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-[#D8D5CB]">
            Discover a collection inspired by the beauty of Indian
            traditions, thoughtfully brought into modern living.
          </p>

          <Link
            href="#collections"
            className="mt-9 inline-flex items-center gap-3 bg-[#B8955A] px-7 py-4 text-xs font-medium uppercase tracking-widest text-[#292722] transition-colors hover:bg-[#D2B989]"
          >
            Explore Aaroma
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
