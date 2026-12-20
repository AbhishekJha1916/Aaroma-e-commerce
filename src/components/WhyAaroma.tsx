import {
  Flower2,
  Gem,
  Heart,
  Leaf,
} from "lucide-react";

const values = [
  {
    title: "Inspired by Heritage",
    description:
      "Celebrating the beauty of India's timeless traditions and culture.",
    icon: Flower2,
  },
  {
    title: "Thoughtful Selection",
    description:
      "Every collection is approached with care, purpose and attention.",
    icon: Gem,
  },
  {
    title: "Meaningful Moments",
    description:
      "Making everyday rituals feel a little more special.",
    icon: Heart,
  },
  {
    title: "A Thoughtful Experience",
    description:
      "Bringing together tradition, aesthetics and modern living.",
    icon: Leaf,
  },
];

export default function WhyAaroma() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">

      <div className="mb-14 text-center">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent">
          The Aaroma Difference
        </p>

        <h2 className="font-serif text-4xl text-primary md:text-5xl">
          More Than Just a Product.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted">
          We believe the little things we bring into our homes
          can make everyday living more meaningful.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((value) => {
          const Icon = value.icon;

          return (
            <div
              key={value.title}
              className="border-t border-border pt-8"
            >
              <Icon
                size={32}
                strokeWidth={1.3}
                className="mb-7 text-accent"
              />

              <h3 className="font-serif text-xl text-primary">
                {value.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted">
                {value.description}
              </p>
            </div>
          );
        })}
      </div>

    </section>
  );
}
