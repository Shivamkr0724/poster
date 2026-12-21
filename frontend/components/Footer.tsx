import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/data";
import { InstagramIcon } from "./Icons";
import { Newsletter } from "./Newsletter";

export function Footer() {
  return (
    <footer className="bg-[#141414] text-[#FBFAF8] border-t border-white/10">
      <div className="page-container py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Policies column */}
        <div className="md:col-span-3 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-white/50">
            POLICIES
          </p>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link
                href="/pages/privacy-policy"
                className="hover:text-[#CDFF65] transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/pages/terms-and-conditions"
                className="hover:text-[#CDFF65] transition-colors"
              >
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link
                href="/pages/return-policy"
                className="hover:text-[#CDFF65] transition-colors"
              >
                Return Policy
              </Link>
            </li>
            <li>
              <Link
                href="/pages/cancellation-policy"
                className="hover:text-[#CDFF65] transition-colors"
              >
                Cancellation Policy
              </Link>
            </li>
            <li>
              <Link
                href="/pages/contact"
                className="hover:text-[#CDFF65] transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories column */}
        <div className="md:col-span-4 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-white/50">
            COLLECTIONS
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/80">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/collections/${c.slug}`}
                  className="hover:text-[#CDFF65] transition-colors"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Brand & Newsletter */}
        <div className="md:col-span-5 space-y-4">
          <Link
            href="/"
            className="inline-block font-heading text-3xl font-bold tracking-tight text-[#E42E2D] uppercase"
          >
            DEE:WARS
          </Link>
          <Newsletter />
          <div className="pt-2">
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="DEE:WARS on Instagram"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/75 hover:text-[#CDFF65]"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>@deewars.gallery</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="page-container py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <span>© 2026 DEE:WARS. All rights reserved.</span>
          <span>Museum-Grade Wall Posters &amp; Framed Prints</span>
        </div>
      </div>
    </footer>
  );
}
