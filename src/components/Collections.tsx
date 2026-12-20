
import Link from "next/link";
import { Flame, Sparkles, Lamp, WavesVertical, ConeIcon } from "lucide-react";

const collections = [
  {
    name: "Agarbatti",
    description: "Everyday rituals, thoughtfully crafted.",
    icon: WavesVertical,
    background: "bg-[#E9DDC9]",
    slug: "agarbatti",
  },
  {
    name: "Dhoop",
    description: "Bring calm into your everyday moments.",
    icon: ConeIcon,
    background: "bg-[#D8C7AC]",
    slug: "dhoop",
  },
  {
    name: "Diyas",
    description: "Celebrate the warmth of tradition.",
    icon: Flame,
    background: "bg-[#E5D6BB]",
    slug: "diyas",
  },
];

export default function Collections() {
  return (
    <section
      id="collections"
      className="mx-auto max-w-7xl px-6 py-20 md:py-28"
    >
      {/* Section heading */}
      <div className="mb-12 text-center">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Explore Aaroma
        </p>

        <h2 className="font-serif text-4xl text-primary md:text-5xl">
          Discover Our Collections
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted">
          Explore thoughtfully selected essentials that
          celebrate India's timeless traditions.
        </p>
      </div>

      {/* Collection cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {collections.map((collection) => {
          const Icon = collection.icon;

          return (
            <Link
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className={`group flex min-h-80 flex-col justify-between p-8 transition-transform duration-300 hover:-translate-y-1 ${collection.background}`}
            >
              <div className="flex justify-end">
                <Icon
                  size={42}
                  strokeWidth={1.2}
                  className="text-primary"
                />
              </div>

              <div>
                <h3 className="font-serif text-3xl text-primary">
                  {collection.name}
                </h3>

                <p className="mt-3 text-sm text-[#675643]">
                  {collection.description}
                </p>

                <span className="mt-6 inline-block text-xs font-medium uppercase tracking-[0.2em] text-primary underline underline-offset-4 group-hover:text-accent">
                  Explore Collection →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
