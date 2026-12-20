
import Link from "next/link";
import { ArrowUpRight, Flower2 } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F0E9DD] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">

        {/* Visual area */}
        <div className="relative flex aspect-5/4 items-center justify-center overflow-hidden bg-[#E3D5BF]">

          <div className="absolute h-72 w-72 rounded-full border border-[#B8955A]/40" />

          <div className="absolute h-56 w-56 rounded-full border border-[#B8955A]/40" />

          <div className="relative flex flex-col items-center gap-5">
            <Flower2
              size={76}
              strokeWidth={0.8}
              className="text-[#8A704D]"
            />

            <p className="font-serif text-3xl italic text-primary">
              Aaroma
            </p>

            <p className="text-[10px] tracking-[0.35em] text-[#806744]">
              ROOTED IN HERITAGE
            </p>
          </div>

          <span className="absolute bottom-6 right-6 text-xs italic text-[#806744]">
            Tradition, beautifully reimagined.
          </span>
        </div>

        {/* Brand story */}
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-accent">
            The Aaroma Story
          </p>

          <h2 className="font-serif text-4xl leading-tight text-primary md:text-5xl">
            Where Tradition Meets
            <span className="block italic">Everyday Living.</span>
          </h2>

          <p className="mt-7 text-base leading-8 text-muted">
            Inspired by India's rich heritage, Aaroma celebrates
            the little rituals that bring meaning and warmth
            to everyday life.
          </p>

          <p className="mt-5 text-base leading-8 text-muted">
            From thoughtfully selected incense to timeless
            traditional essentials, we believe that the beauty
            of Indian living deserves a place in every home.
          </p>

          <Link
            href="#contact"
            className="mt-9 inline-flex items-center gap-3 border-b border-accent pb-2 text-sm font-medium text-primary transition-colors hover:text-accent"
          >
            Discover Our Philosophy
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
