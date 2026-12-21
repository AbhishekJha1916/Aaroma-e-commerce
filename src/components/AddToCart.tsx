"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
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

export default function AddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  function handleAddToCart() {
  addToCart(product, quantity);
  alert(`${quantity} x ${product.name} added to cart!`);
}

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-primary">
        Quantity
      </p>

      <div className="mb-6 inline-flex items-center border border-border">
        <button
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="p-3 hover:bg-[#E9DDC9]"
          aria-label="Decrease quantity"
        >
          <Minus size={16} />
        </button>

        <span className="min-w-12 text-center text-sm">
          {quantity}
        </span>

        <button
          onClick={() => setQuantity((q) => q + 1)}
          className="p-3 hover:bg-[#E9DDC9]"
          aria-label="Increase quantity"
        >
          <Plus size={16} />
        </button>
      </div>

      <button
        onClick={handleAddToCart}
        className="flex w-full items-center justify-center gap-3 bg-primary px-8 py-4 text-sm uppercase tracking-widest text-white transition-colors hover:bg-[#354C40]"
      >
        <ShoppingBag size={18} />
        Add to Bag
      </button>
    </div>
  );
}
