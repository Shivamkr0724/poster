"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "./StoreProvider";
import { CartIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";
import { DesktopMegaMenu, MobileNavDrawer } from "./NavigationMenu";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { cartCount, setActiveDrawer } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = isHome && !scrolled && !megaOpen;
  const headerBg = isTransparent
    ? "bg-transparent text-[#E42E2D]"
    : "bg-[#141414] text-[#FBFAF8] border-b border-white/10 shadow-md";

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`sticky top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isHome ? "-mb-16 md:-mb-20" : ""
        } ${headerBg}`}
      >
        <div className="page-container h-16 md:h-20 flex items-center justify-between gap-4 relative">
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              aria-label="Site navigation"
              onClick={() => setActiveDrawer("mobileMenu")}
              className="p-1.5 hover:opacity-80"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Desktop Primary Nav */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-[15px] font-medium"
          >
            <Link
              href="/"
              onMouseEnter={() => setMegaOpen(false)}
              className="magnet-link py-1"
            >
              <span className="btn-text">Home</span>
              <span className="btn-duplicate" aria-hidden="true">
                Home
              </span>
            </Link>

            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((v) => !v)}
              onMouseEnter={() => setMegaOpen(true)}
              className="magnet-link py-1 cursor-pointer"
            >
              <span className="btn-text">Categories</span>
              <span className="btn-duplicate" aria-hidden="true">
                Categories
              </span>
            </button>

            <Link
              href="/collections/all"
              onMouseEnter={() => setMegaOpen(false)}
              className="magnet-link py-1"
            >
              <span className="btn-text">All Posters</span>
              <span className="btn-duplicate" aria-hidden="true">
                All Posters
              </span>
            </Link>

            <Link
              href="/pages/contact"
              onMouseEnter={() => setMegaOpen(false)}
              className="magnet-link py-1"
            >
              <span className="btn-text">Contact Us</span>
              <span className="btn-duplicate" aria-hidden="true">
                Contact Us
              </span>
            </Link>

            <button
              type="button"
              onMouseEnter={() => setMegaOpen(false)}
              onClick={() => setActiveDrawer("search")}
              className="magnet-link py-1 cursor-pointer"
            >
              <span className="btn-text">Search</span>
              <span className="btn-duplicate" aria-hidden="true">
                Search
              </span>
            </button>
          </nav>

          {/* Centered Brand Logo */}
          <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <Link
              href="/"
              className="font-heading text-2xl md:text-[28px] font-bold tracking-[-0.04em] text-[#E42E2D] uppercase select-none"
            >
              DEE:WARS
            </Link>
          </div>

          {/* Right Utility Icons */}
          <div
            onMouseEnter={() => setMegaOpen(false)}
            className="flex items-center gap-4 md:gap-5"
          >
            <button
              type="button"
              aria-label="Search"
              onClick={() => setActiveDrawer("search")}
              className="p-1 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <SearchIcon className="w-5 h-5" />
            </button>

            <button
              type="button"
              aria-label="Account"
              onClick={() => setActiveDrawer("account")}
              className="hidden sm:inline-flex p-1 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <UserIcon className="w-5 h-5" />
            </button>

            <button
              type="button"
              aria-label={`Open cart, ${cartCount} items`}
              onClick={() => setActiveDrawer("cart")}
              className="relative p-1 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <CartIcon className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 bg-[#E42E2D] text-[#171717] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <DesktopMegaMenu open={megaOpen} onClose={() => setMegaOpen(false)} />
      </header>
      <MobileNavDrawer />
    </>
  );
}
