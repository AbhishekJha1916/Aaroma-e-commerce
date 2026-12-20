
"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X } from "lucide-react";

const cartCount = 0;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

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
          <Link href="/" className="text-sm text-foreground hover:text-accent">
            Home
          </Link>
          <Link href="#collections" className="text-sm text-foreground hover:text-accent">
            Collections
          </Link>
          <Link href="#about" className="text-sm text-foreground hover:text-accent">
            Our Story
          </Link>
          <Link href="#contact" className="text-sm text-foreground hover:text-accent">
            Contact
          </Link>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 md:flex">
          <button type="button" aria-label="Search" className="text-primary hover:text-accent">
            <Search size={19} strokeWidth={1.5} />
          </button>

          <button type="button" aria-label="Shopping bag" className="relative text-primary hover:text-accent">
            <ShoppingBag size={19} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-4 md:hidden">
          <button type="button" aria-label="Search" className="text-primary">
            <Search size={20} strokeWidth={1.5} />
          </button>

          <button type="button" aria-label="Shopping bag" className="relative text-primary">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] text-white">
                {cartCount}
              </span>
            )}
          </button>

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
            <Link href="/" onClick={closeMenu} className="text-sm text-primary">
              Home
            </Link>
            <Link href="#collections" onClick={closeMenu} className="text-sm text-primary">
              Collections
            </Link>
            <Link href="#about" onClick={closeMenu} className="text-sm text-primary">
              Our Story
            </Link>
            <Link href="#contact" onClick={closeMenu} className="text-sm text-primary">
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
