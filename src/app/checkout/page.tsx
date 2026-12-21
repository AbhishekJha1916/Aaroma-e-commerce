"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
  const { cartItems, cartTotal } = useCart();
  const router = useRouter();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [shippingMethod, setShippingMethod] = useState("standard");

  const shippingCharge = shippingMethod === "standard" ? 50 : 0;
  const finalTotal = cartTotal + shippingCharge;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    alert("Checkout form submitted! Order processing will be implemented next.");
  }

  if (cartItems.length === 0) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center px-6 py-24 text-center">
        <ShoppingBag size={40} className="text-accent" />

        <h1 className="mt-6 font-serif text-3xl text-primary">
          Your Bag is Empty
        </h1>

        <p className="mt-3 text-sm text-muted">
          Add something beautiful before proceeding to checkout.
        </p>

        <Link
          href="/collections"
          className="mt-8 bg-primary px-8 py-4 text-xs uppercase tracking-widest text-white hover:bg-accent"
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
          Almost Yours
        </p>

        <h1 className="mt-3 font-serif text-4xl text-primary md:text-5xl">
          Checkout
        </h1>

        <p className="mt-3 text-sm text-muted">
          Enter your details to prepare your order.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">

          {/* Customer Details */}
          <section className="space-y-10">

            <div>
              <h2 className="font-serif text-2xl text-primary">
                Contact Information
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs uppercase tracking-widest text-muted">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-accent"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-muted">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-accent"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-muted">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-accent"
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div>
              <h2 className="font-serif text-2xl text-primary">
                Delivery Address
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs uppercase tracking-widest text-muted">
                    House / Flat / Building
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    autoComplete="address-line1"
                    className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-accent"
                    placeholder="House number, street name"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs uppercase tracking-widest text-muted">
                    Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    name="landmark"
                    autoComplete="off"
                    className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-accent"
                    placeholder="Nearby landmark"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-muted">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    autoComplete="address-level2"
                    className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-accent"
                    placeholder="City"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-muted">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    required
                    autoComplete="address-level1"
                    className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-accent"
                    placeholder="State"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-muted">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    autoComplete="postal-code"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-accent"
                    placeholder="6-digit PIN code"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-muted">
                    Country
                  </label>
                  <input
                    type="text"
                    name="country"
                    value="India"
                    readOnly
                    className="w-full border border-border bg-[#F8F5EF] px-4 py-3 text-sm text-muted outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div>
              <h2 className="font-serif text-2xl text-primary">
                Shipping Method
              </h2>

              <div className="mt-6 space-y-3">
                <label className="flex cursor-pointer items-center justify-between border border-border bg-white p-5">
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "standard"}
                      onChange={() => setShippingMethod("standard")}
                    />
                    <span>
                      <span className="block text-sm text-primary">
                        Standard Delivery
                      </span>
                      <span className="mt-1 block text-xs text-muted">
                        Shipping charge
                      </span>
                    </span>
                  </span>
                  <span className="text-sm">₹50</span>
                </label>

                <label className="flex cursor-pointer items-center justify-between border border-border bg-white p-5">
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "free"}
                      onChange={() => setShippingMethod("free")}
                    />
                    <span>
                      <span className="block text-sm text-primary">
                        Free Delivery
                      </span>
                      <span className="mt-1 block text-xs text-muted">
                        Promotional option for demonstration
                      </span>
                    </span>
                  </span>
                  <span className="text-sm">₹0</span>
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h2 className="font-serif text-2xl text-primary">
                Payment Method
              </h2>

              <div className="mt-6 space-y-3">
                <label className="flex cursor-pointer items-center gap-3 border border-border bg-white p-5">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <span>
                    <span className="block text-sm text-primary">
                      Cash on Delivery
                    </span>
                    <span className="mt-1 block text-xs text-muted">
                      Pay when your order arrives.
                    </span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-3 border border-border bg-white p-5">
                  <input
                    type="radio"
                    name="payment"
                    value="online"
                    checked={paymentMethod === "online"}
                    onChange={() => setPaymentMethod("online")}
                  />
                  <span>
                    <span className="block text-sm text-primary">
                      Online Payment
                    </span>
                    <span className="mt-1 block text-xs text-muted">
                      Payment gateway integration coming soon.
                    </span>
                  </span>
                </label>
              </div>
            </div>
          </section>

          {/* Order Summary */}
          <aside className="h-fit bg-white p-7 lg:sticky lg:top-28">
            <h2 className="font-serif text-2xl text-primary">
              Your Order
            </h2>

            <div className="mt-7 space-y-5">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="text-primary">{item.name}</p>
                    <p className="mt-1 text-xs text-muted">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="shrink-0 text-primary">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 space-y-4 border-t border-border pt-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span>₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted">Shipping</span>
                <span>₹{shippingCharge}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-between border-t border-border pt-6 font-medium text-primary">
              <span>Total</span>
              <span>₹{finalTotal.toLocaleString("en-IN")}</span>
            </div>

            <button
              type="submit"
              disabled={paymentMethod === "online"}
              className="mt-8 w-full bg-primary px-6 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              {paymentMethod === "online"
                ? "Online Payment Coming Soon"
                : "Place Order"}
            </button>

            <Link
              href="/cart"
              className="mt-5 flex items-center justify-center gap-2 text-xs text-muted hover:text-accent"
            >
              <ArrowLeft size={14} />
              Return to Shopping Bag
            </Link>

            <p className="mt-6 text-center text-xs leading-5 text-muted">
              Your order details are currently handled as a demonstration.
              No payment or actual order will be created.
            </p>
          </aside>
        </div>
      </form>
    </main>
  );
}
