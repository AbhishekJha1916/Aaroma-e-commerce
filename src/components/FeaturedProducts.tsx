import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      {/* Section heading */}
      <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent">
            Curated for Your Home
          </p>

          <h2 className="font-serif text-4xl text-primary md:text-5xl">
            Featured Collections
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
            Discover thoughtfully selected essentials that bring
            warmth, fragrance and tradition into your everyday life.
          </p>
        </div>

        <Link
          href="/collections"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary transition-colors hover:text-accent"
        >
          View All Products
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
