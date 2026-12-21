"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import { ProductGrid } from "./ProductGrid";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SquiggleUnderline,
} from "./Icons";

const STYLE_SLIDES = [
  {
    title: "Framed Editions",
    subtitle: "Matte black, crisp white & solid oak frames ready to hang",
    cta: "/collections/minimalist",
    image: "/posters/bauhaus-monolith.svg",
  },
  {
    title: "Oversized A1 Prints",
    subtitle: "Statement gallery pieces on 300 GSM archival cotton rag",
    cta: "/collections/abstract-art",
    image: "/posters/solar-rift-abstract.svg",
  },
  {
    title: "Landscape Panoramas",
    subtitle: "Widescreen cinema & motorsport silhouettes for wide walls",
    cta: "/collections/cars",
    image: "/posters/apex-gt-1989.svg",
  },
];

const MOST_SOLD_SLIDES = [
  {
    title: "Neo-Tokyo Ronin",
    slug: "neo-tokyo-ronin-print",
    image: "/posters/neo-tokyo-ronin.svg",
    note: "Our #1 crimson ink collector edition across A2 & A1.",
  },
  {
    title: "Number 10 Legacy",
    slug: "number-ten-legacy-print",
    image: "/posters/number-ten-legacy.svg",
    note: "Iconic matchday silhouette under stadium floodlights.",
  },
  {
    title: "Kyoto Express 1974",
    slug: "kyoto-express-1974",
    image: "/posters/kyoto-express-1974.svg",
    note: "Mid-century railway lithograph with warm bone stock.",
  },
  {
    title: "Arcade Zero 1998",
    slug: "arcade-zero-1998",
    image: "/posters/arcade-zero-1998.svg",
    note: "Retro CRT cabinet geometry with acid-lime HUD.",
  },
  {
    title: "Swiss Grid No. 09",
    slug: "swiss-grid-specimen-no9",
    image: "/posters/swiss-grid-specimen-no9",
    imagePath: "/posters/swiss-grid-no9.svg",
    note: "International Typographic Style grid specimen.",
  },
];

export function HomeShowcase() {
  const [styleIdx, setStyleIdx] = useState(0);
  const [dealsTab, setDealsTab] = useState<"new" | "clearance">("new");
  const [mostSoldIdx, setMostSoldIdx] = useState(0);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const newDropProducts = PRODUCTS.filter((p) => p.isNewDrop).slice(0, 4);
  const clearanceProducts = PRODUCTS.filter((p) => p.isClearance).slice(0, 4);
  const displayedDeals =
    dealsTab === "new" ? newDropProducts : clearanceProducts;

  const activeStyle = STYLE_SLIDES[styleIdx];
  const activeMostSold = MOST_SOLD_SLIDES[mostSoldIdx];

  return (
    <>
      {/* 1. Poster Styles Slideshow ("types of shirts" equivalent) */}
      <section className="py-12 md:py-16 bg-[#FBFAF8] border-t border-[#171717]/10">
        <div className="page-container">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-heading text-3xl md:text-5xl font-medium uppercase tracking-tight">
              <span className="relative inline-block">
                <span>poster finishes &amp; frames</span>
                <SquiggleUnderline className="w-full h-3 text-[#E42E2D] mt-1" />
              </span>
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous style slide"
                onClick={() =>
                  setStyleIdx((i) =>
                    i === 0 ? STYLE_SLIDES.length - 1 : i - 1
                  )
                }
                className="w-9 h-9 border border-[#171717]/25 flex items-center justify-center hover:bg-[#171717] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeftIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next style slide"
                onClick={() =>
                  setStyleIdx((i) => (i + 1) % STYLE_SLIDES.length)
                }
                className="w-9 h-9 border border-[#171717]/25 flex items-center justify-center hover:bg-[#171717] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 bg-[#141414] text-white overflow-hidden">
            <div className="md:col-span-7 p-8 md:p-14 flex flex-col justify-center space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#CDFF65]">
                0{styleIdx + 1} / 0{STYLE_SLIDES.length}
              </span>
              <h3 className="font-heading text-4xl md:text-6xl font-medium uppercase leading-none">
                {activeStyle.title}
              </h3>
              <p className="text-sm md:text-base text-white/75 max-w-md">
                {activeStyle.subtitle}
              </p>
              <div className="pt-2">
                <Link
                  href={activeStyle.cta}
                  className="inline-flex items-center gap-2 bg-[#E42E2D] text-[#171717] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#CDFF65] transition-colors"
                >
                  <span>Shop Now</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:h-[380px] bg-[#0D0D0D] flex items-center justify-center p-6">
              <img
                src={activeStyle.image}
                alt={activeStyle.title}
                className="h-full max-h-[320px] w-auto object-contain shadow-2xl"
              />
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {STYLE_SLIDES.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Page ${idx + 1}`}
                onClick={() => setStyleIdx(idx)}
                className={`h-2 transition-all cursor-pointer ${
                  idx === styleIdx
                    ? "w-8 bg-[#171717]"
                    : "w-2 bg-[#171717]/25 hover:bg-[#171717]/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Clearance Sale Banner */}
      <section className="py-16 md:py-24 bg-[#141414] text-white">
        <div className="page-container text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#CDFF65]">
            everything under 499/-
          </p>
          <h2 className="font-heading text-4xl md:text-6xl font-medium uppercase">
            <span className="relative inline-block">
              <span>CLEARANCE SALE</span>
              <SquiggleUnderline className="w-full h-3 text-[#E42E2D] mt-1" />
            </span>
          </h2>
          <p className="text-sm md:text-base text-white/75">
            Shop your favourite wall posters and collector prints, with select
            archival editions under ₹499/-. Limited print runs before they
            rotate out.
          </p>
          <div className="pt-2">
            <Link
              href="/collections/clearance-sale"
              className="inline-flex items-center gap-2 border border-[#E42E2D] text-[#E42E2D] px-8 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-[#E42E2D] hover:text-[#171717] transition-colors"
            >
              <span>SHOP NOW</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. BEST DEALS Tabbed Product Grid */}
      <section className="py-14 md:py-20 bg-[#FBFAF8]">
        <div className="page-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="font-heading text-3xl md:text-5xl font-medium uppercase">
              <span className="relative inline-block">
                <span>BEST DEALS</span>
                <SquiggleUnderline className="w-full h-3 text-[#E42E2D] mt-1" />
              </span>
            </h2>

            <div className="flex items-center gap-6" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={dealsTab === "new"}
                onClick={() => setDealsTab("new")}
                className={`text-sm font-bold uppercase tracking-wider pb-1.5 border-b-2 transition-colors cursor-pointer ${
                  dealsTab === "new"
                    ? "border-[#171717] text-[#171717]"
                    : "border-transparent text-[#171717]/45 hover:text-[#171717]"
                }`}
              >
                2026 New Drops
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dealsTab === "clearance"}
                onClick={() => setDealsTab("clearance")}
                className={`text-sm font-bold uppercase tracking-wider pb-1.5 border-b-2 transition-colors cursor-pointer ${
                  dealsTab === "clearance"
                    ? "border-[#171717] text-[#171717]"
                    : "border-transparent text-[#171717]/45 hover:text-[#171717]"
                }`}
              >
                Clearance Sale
              </button>
            </div>
          </div>

          <ProductGrid products={displayedDeals} columns={4} />

          <div className="mt-10 text-center">
            <Link
              href={
                dealsTab === "new"
                  ? "/collections/new-drops"
                  : "/collections/clearance-sale"
              }
              className="inline-flex items-center gap-2 bg-[#171717] text-white px-7 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#E42E2D] hover:text-[#171717] transition-colors"
            >
              <span>View all</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Steal Deal Marquee */}
      <div className="bg-[#CDFF65] text-[#171717] py-3 border-y border-[#171717]/15 overflow-hidden">
        <div className={`marquee-track ${marqueePaused ? "paused" : ""}`}>
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="font-heading text-lg md:text-2xl font-bold tracking-[0.25em] uppercase mx-8 shrink-0"
            >
              S T E A L &nbsp; D E A L &nbsp; — —
            </span>
          ))}
        </div>
      </div>

      {/* 5. MOST SOLD PRINT OF 2026 Showcase */}
      <section className="py-14 md:py-20 bg-[#FBFAF8]">
        <div className="page-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E42E2D]">
              Collector Spotlight
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-medium uppercase leading-none">
              MOST SOLD PRINTS OF 2026
            </h2>
            <p className="text-sm md:text-base text-[#171717]/75">
              {activeMostSold.note}
            </p>
            <div className="pt-2 flex items-center gap-3">
              <Link
                href={`/products/${activeMostSold.slug}`}
                className="inline-flex items-center gap-2 bg-[#E42E2D] text-[#171717] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#171717] hover:text-white transition-colors"
              >
                <span>Shop {activeMostSold.title}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex items-center gap-2 pt-4">
              {MOST_SOLD_SLIDES.map((s, idx) => (
                <button
                  key={s.slug}
                  type="button"
                  aria-label={`Showcase ${idx + 1}`}
                  onClick={() => setMostSoldIdx(idx)}
                  className={`h-2 transition-all cursor-pointer ${
                    idx === mostSoldIdx
                      ? "w-8 bg-[#171717]"
                      : "w-2 bg-[#171717]/25"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#141414] p-8 md:p-12 flex items-center justify-center">
            <img
              src={activeMostSold.imagePath || activeMostSold.image}
              alt={activeMostSold.title}
              className="w-full max-w-[320px] aspect-[3/4] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* 6. All 10 Categories Directory Strip */}
      <section className="py-12 md:py-16 bg-[#F6F7F4] border-y border-[#171717]/10">
        <div className="page-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading text-3xl md:text-5xl font-medium uppercase">
                Frame Your{" "}
                <span className="relative inline-block">
                  <span>Passion</span>
                  <SquiggleUnderline className="w-full h-3 text-[#E42E2D] mt-1" />
                </span>
                . Own the Wall.
              </h2>
              <p className="text-sm text-[#171717]/70 mt-2">
                Explore all 10 curated wall poster categories.
              </p>
            </div>
            <Link
              href="/collections/all"
              className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-[#E42E2D]"
            >
              EXPLORE ALL
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/collections/${cat.slug}`}
                className="bg-white border border-[#171717]/15 px-4 py-3.5 hover:border-[#171717] hover:bg-[#CDFF65] transition-colors flex items-center justify-between gap-2"
              >
                <span className="font-heading text-sm font-semibold uppercase tracking-tight">
                  {cat.name}
                </span>
                <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Stats & Superior Product Line Marquee */}
      <section className="py-14 bg-[#FBFAF8]">
        <div className="page-container grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 border border-[#171717]/10 bg-white">
            <p className="font-heading text-4xl md:text-5xl font-bold text-[#E42E2D]">
              400+
            </p>
            <p className="text-xs font-bold uppercase tracking-widest text-[#171717]/65 mt-1">
              Original Designs
            </p>
          </div>
          <div className="p-6 border border-[#171717]/10 bg-white">
            <p className="font-heading text-4xl md:text-5xl font-bold text-[#171717]">
              100,000+
            </p>
            <p className="text-xs font-bold uppercase tracking-widest text-[#171717]/65 mt-1">
              Walls Framed
            </p>
          </div>
          <div className="p-6 border border-[#171717]/10 bg-white">
            <p className="font-heading text-4xl md:text-5xl font-bold text-[#171717]">
              300 GSM
            </p>
            <p className="text-xs font-bold uppercase tracking-widest text-[#171717]/65 mt-1">
              Archival Paper
            </p>
          </div>
          <div className="p-6 border border-[#171717]/10 bg-white">
            <p className="font-heading text-4xl md:text-5xl font-bold text-[#4D7C0F]">
              4 Sizes
            </p>
            <p className="text-xs font-bold uppercase tracking-widest text-[#171717]/65 mt-1">
              A4 · A3 · A2 · A1
            </p>
          </div>
        </div>

        <div className="mt-10 bg-[#141414] text-white py-3.5 overflow-hidden flex items-center">
          <div className={`marquee-track ${marqueePaused ? "paused" : ""}`}>
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className="font-heading text-base md:text-lg font-bold tracking-[0.2em] uppercase mx-8 shrink-0"
              >
                SUPERIOR ARCHIVAL LINE · MATTE &amp; GLOSSY · READY TO HANG
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            className="sr-only"
          >
            {marqueePaused ? "Resume scrolling" : "Pause scrolling"}
          </button>
        </div>
      </section>
    </>
  );
}
