import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";

const categories = [
  {
    name: "Agarbatti",
    slug: "agarbatti",
    description: "Explore beautiful fragrances for your everyday rituals.",
  },
  {
    name: "Dhoop",
    slug: "dhoop",
    description: "Discover traditional aromas for peaceful moments.",
  },
  {
    name: "Diyas",
    slug: "diyas",
    description: "Bring warmth and timeless elegance to your home.",
  },
];

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [
    { slug: "agarbatti" },
    { slug: "dhoop" },
    { slug: "diyas" },
  ];
}

function CollectionContent({ slug }: { slug: string }) {
  const category = categories.find(
    (item) => item.slug === slug
  );

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter(
    (product) => product.category === category.name
  );

  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <Link
          href="/collections"
          className="mb-12 inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
        >
          <ArrowLeft size={16} />
          All Collections
        </Link>

        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Aaroma Collections
          </p>

          <h1 className="mb-5 font-serif text-4xl text-primary md:text-6xl">
            {category.name}
          </h1>

          <p className="text-sm leading-7 text-muted md:text-base">
            {category.description}
          </p>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-muted">
            Products are coming soon. Stay connected with Aaroma.
          </p>
        )}
      </section>
    </main>
  );
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;

  return (
    <Suspense fallback={<div className="p-10">Loading collection...</div>}>
      <CollectionContent slug={slug} />
    </Suspense>
  );
}
