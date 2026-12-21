"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";

type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  function handleAddToCart() {
    addToCart(product, 1);
    alert(`${product.name} added to your bag!`);
  }

  return (
    <article className="group">
      {/* Clickable product content */}
      <Link
        href={`/products/${product.slug}`}
        className="block"
        aria-label={`View ${product.name}`}
      >
        {/* Product image */}
        <div className="relative aspect-square overflow-hidden bg-[#E9DDC9]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : null}

          <span className="absolute left-4 top-4 bg-[#F8F5EF] px-3 py-1 text-[10px] uppercase tracking-widest text-[#77736B]">
            {product.category}
          </span>
        </div>

        {/* Product information */}
        <div className="pt-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-xl text-primary transition-colors group-hover:text-accent">
                {product.name}
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted">
                {product.description}
              </p>
            </div>

            <p className="shrink-0 text-sm font-medium text-primary">
              ₹{product.price}
            </p>
          </div>
        </div>
      </Link>

      {/* Independent Add to Bag button */}
      <button
        type="button"
        onClick={handleAddToCart}
        className="mt-5 flex w-full items-center justify-center gap-2 border border-primary px-4 py-3 text-xs uppercase tracking-widest text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
      >
        <ShoppingBag size={15} strokeWidth={1.5} />
        Add to Bag
      </button>
    </article>
  );
}
