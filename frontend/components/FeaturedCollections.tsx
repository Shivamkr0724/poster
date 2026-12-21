import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/data";
import { SquiggleUnderline } from "./Icons";

export function FeaturedCollections() {
  const featured = CATEGORIES.filter((c) => c.featured);

  return (
    <section className="py-14 md:py-20 bg-[#FBFAF8]">
      <div className="page-container">
        <div className="mb-8 md:mb-12 flex items-end justify-between gap-4">
          <h2 className="font-heading text-3xl md:text-5xl font-medium uppercase tracking-tight">
            <span className="relative inline-block">
              <span>featured collection</span>
              <SquiggleUnderline className="w-full h-3 text-[#E42E2D] mt-1" />
            </span>
          </h2>
          <Link
            href="/collections/all"
            className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-[#E42E2D]"
          >
            Explore All 10 Categories
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {featured.map((cat) => (
            <Link
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              className="group block"
            >
              <div className="aspect-[3/4] bg-[#171717] overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <span className="absolute bottom-3 left-3 bg-[#CDFF65] text-[#171717] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
                  Explore
                </span>
              </div>
              <p className="mt-3 font-heading text-lg md:text-xl font-medium uppercase tracking-tight group-hover:text-[#E42E2D] transition-colors">
                {cat.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
