
"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/collections" },
    { label: "Our Story", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="relative z-50 border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Brand */}
        <Link href="/" className="flex flex-col" onClick={closeMenu}>
          <span className="font-serif text-2xl tracking-[0.18em] text-primary">
            AAROMA
          </span>
          <span className="mt-1 text-[8px] tracking-[0.3em] text-muted">
            THE ART OF INDIAN LIVING
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-foreground transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop shopping bag */}
        <div className="hidden items-center md:flex">
          <Link
            href="/cart"
            aria-label={`Shopping bag, ${cartCount} items`}
            className="relative text-primary transition-colors hover:text-accent"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-5 md:hidden">
          <Link
            href="/cart"
            aria-label={`Shopping bag, ${cartCount} items`}
            className="relative text-primary"
            onClick={closeMenu}
          >
            <ShoppingBag size={20} strokeWidth={1.5} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-primary"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="absolute left-0 top-full w-full border-t border-border bg-background px-6 py-7 shadow-lg md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="text-sm text-primary transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
