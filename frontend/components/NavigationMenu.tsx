"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/data";
import { useStore } from "./StoreProvider";
import {
  ChevronDownIcon,
  CloseIcon,
  HomeIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
  ArrowRightIcon,
} from "./Icons";

export function DesktopMegaMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      aria-hidden={!open}
      className={`absolute left-0 right-0 top-full z-50 grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open
          ? "grid-rows-[1fr] opacity-100 pointer-events-auto"
          : "grid-rows-[0fr] opacity-0 pointer-events-none"
      }`}
    >
      <div className="overflow-hidden">
        <div className="bg-[#FBFAF8] text-[#171717] border-b border-[#171717]/15 shadow-2xl">
          <div className="page-container py-8">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#171717]/10">
              <span className="font-heading text-sm font-semibold uppercase tracking-widest text-[#171717]/60">
                Browse Wall Art Categories
              </span>
              <Link
                href="/collections/all"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#171717] text-white px-4 py-2 hover:bg-[#E42E2D] hover:text-[#171717] transition-colors"
              >
                <span>SHOP ALL</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/collections/${cat.slug}`}
                  onClick={onClose}
                  className="group flex items-center gap-3 p-2 border border-transparent hover:border-[#171717]/20 hover:bg-[#F6F7F4] transition-all"
                >
                  <div className="w-12 h-16 shrink-0 bg-[#171717] overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-semibold uppercase tracking-tight text-[#171717] group-hover:text-[#E42E2D] transition-colors truncate">
                      {cat.name}
                    </p>
                    <p className="text-[11px] text-[#171717]/60 line-clamp-2 mt-0.5">
                      {cat.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#171717]/10 flex flex-wrap gap-6 text-xs font-semibold uppercase tracking-wider">
              <Link
                href="/collections/new-drops"
                onClick={onClose}
                className="hover:text-[#E42E2D] transition-colors"
              >
                2026 New Drops
              </Link>
              <Link
                href="/collections/clearance-sale"
                onClick={onClose}
                className="text-[#E11D48] hover:underline"
              >
                Clearance Sale — Under ₹499
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileNavDrawer() {
  const { activeDrawer, setActiveDrawer } = useStore();
  const [catOpen, setCatOpen] = useState(true);

  if (activeDrawer !== "mobileMenu") return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      <div
        className="fixed inset-0 bg-black/60"
        onClick={() => setActiveDrawer(null)}
      />
      <aside
        role="dialog"
        aria-label="Mobile navigation"
        className="relative w-full max-w-sm bg-[#F6F7F4] text-[#171717] h-full flex flex-col z-10 overflow-y-auto"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#171717]/10">
          <span className="font-heading text-xl font-bold tracking-tight text-[#E42E2D]">
            DEE:WARS
          </span>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setActiveDrawer(null)}
            className="p-2 hover:bg-[#171717]/5"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-5 py-4 space-y-2">
          <Link
            href="/"
            onClick={() => setActiveDrawer(null)}
            className="block py-3 border-b border-[#171717]/10 font-heading text-lg uppercase font-medium"
          >
            Home
          </Link>

          <div className="border-b border-[#171717]/10 py-2">
            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              className="w-full flex items-center justify-between py-2 font-heading text-lg uppercase font-medium"
            >
              <span>Categories</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${catOpen ? "rotate-180" : ""
                  }`}
              />
            </button>
            {catOpen && (
              <div className="pl-3 pb-2 grid grid-cols-2 gap-2 mt-1">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/collections/${cat.slug}`}
                    onClick={() => setActiveDrawer(null)}
                    className="text-sm py-1.5 text-[#171717]/80 hover:text-[#E42E2D]"
                  >
                    {cat.name}
                  </Link>
                ))}
                <Link
                  href="/collections/all"
                  onClick={() => setActiveDrawer(null)}
                  className="col-span-2 text-xs font-bold uppercase tracking-wider text-[#E42E2D] pt-1"
                >
                  Shop All →
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/collections/clearance-sale"
            onClick={() => setActiveDrawer(null)}
            className="block py-3 border-b border-[#171717]/10 font-heading text-lg uppercase font-medium text-[#E11D48]"
          >
            Clearance Sale
          </Link>

          <Link
            href="/pages/contact"
            onClick={() => setActiveDrawer(null)}
            className="block py-3 border-b border-[#171717]/10 font-heading text-lg uppercase font-medium"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setActiveDrawer("search")}
            className="w-full text-left py-3 border-b border-[#171717]/10 font-heading text-lg uppercase font-medium"
          >
            Search
          </button>

          <button
            type="button"
            onClick={() => setActiveDrawer("account")}
            className="w-full text-left py-3 border-b border-[#171717]/10 font-heading text-lg uppercase font-medium"
          >
            Account / Login
          </button>
        </nav>
      </aside>
    </div>
  );
}

export function MobileDock() {
  const { setActiveDrawer } = useStore();

  return (
    <nav
      aria-label="Mobile quick dock"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#141414] text-[#FBFAF8] border-t border-white/15 grid grid-cols-4 h-14"
    >
      <Link
        href="/"
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-wider hover:text-[#CDFF65]"
      >
        <HomeIcon className="w-4 h-4" />
        <span>Home</span>
      </Link>
      <button
        type="button"
        onClick={() => setActiveDrawer("mobileMenu")}
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-wider hover:text-[#CDFF65]"
      >
        <MenuIcon className="w-4 h-4" />
        <span>Menu</span>
      </button>
      <button
        type="button"
        onClick={() => setActiveDrawer("search")}
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-wider hover:text-[#CDFF65]"
      >
        <SearchIcon className="w-4 h-4" />
        <span>Search</span>
      </button>
      <button
        type="button"
        onClick={() => setActiveDrawer("account")}
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-wider hover:text-[#CDFF65]"
      >
        <UserIcon className="w-4 h-4" />
        <span>Account</span>
      </button>
    </nav>
  );
}
