
import Link from "next/link";
import { Flame, Sparkles, Lamp, ArrowRight, WavesVertical, ConeIcon } from "lucide-react";

const collections = [
  {
    name: "Agarbatti",
    description: "Discover fragrances that bring calm and warmth to your everyday rituals.",
    slug: "agarbatti",
    icon: WavesVertical,
    color: "#E9DDC9",
  },
  {
    name: "Dhoop",
    description: "Explore traditional fragrances for peaceful and meaningful moments.",
    slug: "dhoop",
    icon: ConeIcon,
    color: "#D8C7AC",
  },
  {
    name: "Diyas",
    description: "Illuminate your home with timeless traditional elegance.",
    slug: "diyas",
    icon: Flame,
    color: "#E5D6BB",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Explore Aaroma
          </p>

          <h1 className="mb-5 font-serif text-4xl text-primary md:text-6xl">
            Our Collections
          </h1>

          <p className="text-sm leading-7 text-muted md:text-base">
            Thoughtfully selected essentials inspired by Indian traditions,
            crafted to bring warmth and meaning to everyday living.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {collections.map((collection) => {
            const Icon = collection.icon;

            return (
              <Link
                href={`/collections/${collection.slug}`}
                key={collection.slug}
                className="group"
              >
                <div
                  className="relative flex aspect-4/5 items-center justify-center overflow-hidden"
                  style={{ backgroundColor: collection.color }}
                >
                  <div className="absolute h-64 w-64 rounded-full border border-[#B8955A]/30" />
                  <div className="absolute h-48 w-48 rounded-full border border-[#B8955A]/40" />

                  <Icon
                    size={85}
                    strokeWidth={1}
                    className="relative text-primary transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex items-center justify-between border-b border-border py-5">
                  <div>
                    <h2 className="font-serif text-2xl text-primary">
                      {collection.name}
                    </h2>
                    <p className="mt-2 text-sm text-muted">
                      {collection.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={20}
                    className="shrink-0 text-accent transition-transform group-hover:translate-x-2"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
