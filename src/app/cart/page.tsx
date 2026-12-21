"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <main className="min-h-[65vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-primary">
          Your Bag is Empty
        </h1>

        <p className="mt-4 text-muted">
          Discover something beautiful for your everyday rituals.
        </p>

        <Link
          href="/collections"
          className="mt-8 bg-primary px-8 py-4 text-xs uppercase tracking-widest text-white hover:bg-accent transition-colors"
        >
          Explore Collections
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="mb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-accent">
          Your Selection
        </p>

        <h1 className="mt-3 font-serif text-4xl text-primary md:text-5xl">
          Shopping Bag
        </h1>

        <p className="mt-3 text-sm text-muted">
          Review your selected pieces before proceeding.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
        {/* Cart Items */}
        <section>
          <div className="hidden grid-cols-[1fr_120px_120px] border-b border-border pb-4 text-xs uppercase tracking-widest text-muted md:grid">
            <span>Product</span>
            <span>Quantity</span>
            <span className="text-right">Total</span>
          </div>

          <div className="divide-y divide-border">
            {cartItems.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-5 py-8 md:grid-cols-[1fr_120px_120px] md:items-center"
              >
                <div className="flex gap-5">
                  <div className="relative h-28 w-28 shrink-0 bg-[#E9DDC9]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-center">
                    <p className="text-xs uppercase tracking-widest text-muted">
                      {item.category}
                    </p>

                    <Link
                      href={`/products/${item.slug}`}
                      className="mt-2 font-serif text-lg text-primary hover:text-accent"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-2 text-sm text-muted">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="mt-3 flex w-fit items-center gap-2 text-xs text-muted hover:text-red-600"
                    >
                      <Trash2 size={13} />
                      Remove
                    </button>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                    aria-label={`Decrease ${item.name} quantity`}
                    className="flex h-8 w-8 items-center justify-center border border-border disabled:opacity-40"
                  >
                    <Minus size={13} />
                  </button>

                  <span className="min-w-5 text-center text-sm">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                    aria-label={`Increase ${item.name} quantity`}
                    className="flex h-8 w-8 items-center justify-center border border-border"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                {/* Item Total */}
                <p className="text-left text-sm font-medium text-primary md:text-right">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
              </article>
            ))}
          </div>

          <Link
            href="/collections"
            className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-primary hover:text-accent"
          >
            <ArrowLeft size={15} />
            Continue Shopping
          </Link>
        </section>

        {/* Order Summary */}
        <aside className="h-fit bg-white p-7">
          <h2 className="font-serif text-2xl text-primary">
            Order Summary
          </h2>

          <div className="mt-8 flex justify-between text-sm">
            <span className="text-muted">Subtotal</span>
            <span>₹{cartTotal.toLocaleString("en-IN")}</span>
          </div>

          <div className="mt-5 flex justify-between text-sm">
            <span className="text-muted">Shipping</span>
            <span className="text-muted">Calculated at checkout</span>
          </div>

          <div className="mt-6 border-t border-border pt-6">
            <div className="flex justify-between">
              <span className="font-medium text-primary">Estimated Total</span>
              <span className="font-medium text-primary">
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <Link
            href="/checkout"
            className="mt-8 flex w-full items-center justify-center bg-primary px-6 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-accent"
          >
            Proceed to Checkout
          </Link>

          <p className="mt-5 text-center text-xs leading-5 text-muted">
            Shipping charges will be calculated during checkout.
          </p>
        </aside>
      </div>
    </main>
  );
}
