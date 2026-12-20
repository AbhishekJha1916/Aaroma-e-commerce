import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      {/* Left Content */}
      <div className="max-w-xl">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Rooted in Tradition · Crafted for Today
        </p>

        <h1 className="font-serif text-5xl leading-[1.15] tracking-tight text-primary md:text-6xl lg:text-7xl">
          Bring Home the
          <span className="block italic">Art of Indian</span>
          Living.
        </h1>

        <p className="mt-7 max-w-md text-base leading-8 text-muted">
          Discover thoughtfully curated essentials that bring warmth, serenity
          and timeless Indian traditions into your everyday life.
        </p>

        {/* Actions */}
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <Link
            href="#collections"
            className="bg-primary px-8 py-4 text-sm text-white transition-colors hover:bg-accent"
          >
            Explore Collection →
          </Link>

          <Link
            href="#about"
            className="text-sm text-primary underline underline-offset-4 transition-colors hover:text-accent"
          >
            Discover Our Story
          </Link>
        </div>
      </div>

      {/* Right Image */}
      <div className="relative">
        <div className="relative aspect-4/5 overflow-hidden bg-[#E9E0D2]">
          <Image
            src="/images/aaroma-hero.jpg"
            alt="Aaroma premium Indian incense collection"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <p className="mt-4 text-right text-xs tracking-[0.2em] text-muted">
          THE ESSENCE OF TIMELESS TRADITION
        </p>
      </div>
    </section>
  );
}
