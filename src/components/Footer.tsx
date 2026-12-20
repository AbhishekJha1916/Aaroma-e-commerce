import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#263A32] text-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand information */}
          <div>
            <Link href="/" className="inline-block">
              <h2 className="font-serif text-3xl tracking-[0.18em]">AAROMA</h2>
            </Link>

            <p className="mt-2 text-[9px] tracking-[0.3em] text-[#D2B989]">
              THE ART OF INDIAN LIVING
            </p>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#D8D5CB]">
              Inspired by India's timeless traditions. Bringing thoughtful
              details and meaningful experiences into everyday living.
            </p>
          </div>

          {/* Explore links */}
          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.2em] text-[#D2B989]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-[#D8D5CB]">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#collections" className="hover:text-white">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-white">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer care */}
          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.2em] text-[#D2B989]">
              Customer Care
            </h3>

            <ul className="space-y-4 text-sm text-[#D8D5CB]">
              <li>
                <Link href="/shipping-policy" className="hover:text-white">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-white">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.2em] text-[#D2B989]">
              Stay Connected
            </h3>

            <p className="mb-6 text-sm leading-7 text-[#D8D5CB]">
              Follow our journey as we bring the art of Indian living to life.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="border border-white/20 px-4 py-2 text-xs tracking-widest transition-colors hover:border-[#D2B989] hover:text-[#D2B989]"
              >
                INSTAGRAM
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="border border-white/20 px-4 py-2 text-xs tracking-widest transition-colors hover:border-[#D2B989] hover:text-[#D2B989]"
              >
                FACEBOOK
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="border border-white/20 px-4 py-2 text-xs tracking-widest transition-colors hover:border-[#D2B989] hover:text-[#D2B989]"
              >
                YOUTUBE
              </a>

              <a
                href="#"
                aria-label="X"
                className="border border-white/20 px-4 py-2 text-xs tracking-widest transition-colors hover:border-[#D2B989] hover:text-[#D2B989]"
              >
                X
              </a>
            </div>

            <Link
              href="#collections"
              className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D2B989] hover:text-white"
            >
              Discover Aaroma
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-7 text-xs text-[#BDBDB4] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Aaroma. All rights reserved.</p>
          <p>Crafted with care. Rooted in tradition.</p>
        </div>
      </div>
    </footer>
  );
}
