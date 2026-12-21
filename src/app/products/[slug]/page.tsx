import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingBag, Minus, Plus } from "lucide-react";
import { products } from "@/data/products";
import AddToCart from "@/components/AddToCart";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10">
        <Link
          href="/collections"
          className="mb-10 inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to Collections
        </Link>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative aspect-square overflow-hidden bg-[#E9DDC9]">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-muted">
                Product image coming soon
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              {product.category}
            </p>

            <h1 className="mb-5 font-serif text-4xl text-primary md:text-5xl">
              {product.name}
            </h1>

            <p className="mb-6 text-2xl text-primary">
              ₹{product.price}
            </p>

            <p className="mb-8 text-sm leading-7 text-muted md:text-base">
              {product.description}
            </p>

            <div className="mb-8 border-y border-border py-6">
              <p className="mb-3 text-sm font-medium text-primary">
                Product Information
              </p>

              <p className="text-sm leading-7 text-muted">
                Thoughtfully selected by Aaroma, bringing together
                traditional inspiration and everyday elegance.
              </p>
            </div>

            <AddToCart product={product} />

            <p className="mt-6 text-xs text-muted">
              Product pricing and details are currently illustrative.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
