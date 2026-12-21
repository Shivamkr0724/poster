"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CATEGORIES, PRODUCTS, formatINR } from "@/lib/data";
import { useStore } from "./StoreProvider";
import { ArrowRightIcon, CloseIcon, SearchIcon } from "./Icons";

function HighlightMatch({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.trim().toLowerCase());
  if (idx === -1) return <>{text}</>;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + query.trim().length);
  const after = text.slice(idx + query.trim().length);
  return (
    <>
      {before}
      <mark className="bg-[#CDFF65] text-[#171717] px-0.5">{match}</mark>
      {after}
    </>
  );
}

export function SearchDrawer() {
  const { activeDrawer, setActiveDrawer } = useStore();
  const [query, setQuery] = useState("");
  const router = useRouter();

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!trimmed) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(trimmed) ||
        p.categoryName.toLowerCase().includes(trimmed) ||
        p.tags.some((t) => t.toLowerCase().includes(trimmed))
    );
  }, [trimmed]);

  const suggestions = useMemo(() => {
    const pool = [
      ...CATEGORIES.map((c) => c.name),
      "Neo-Tokyo",
      "Number 10 Legacy",
      "Bauhaus Monolith",
      "Kyoto Express",
      "Arcade Zero",
      "Swiss Grid",
    ];
    if (!trimmed) return pool.slice(0, 6);
    return pool.filter((s) => s.toLowerCase().includes(trimmed)).slice(0, 6);
  }, [trimmed]);

  if (activeDrawer !== "search") return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveDrawer(null);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#171717]/60"
        onClick={() => setActiveDrawer(null)}
      />
      <div
        role="dialog"
        aria-label="Search"
        aria-modal="true"
        className="relative z-10 w-full max-w-lg bg-[#F6F7F4] text-[#171717] h-full flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#171717]/10">
          <h2 className="font-heading text-lg font-semibold uppercase tracking-tight">
            Search
          </h2>
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setActiveDrawer(null)}
            className="p-1.5 hover:bg-[#171717]/10 cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="px-6 py-4 border-b border-[#171717]/10"
        >
          <div className="relative flex items-center bg-white border border-[#171717]/25 focus-within:border-[#171717]">
            <SearchIcon className="w-4 h-4 ml-3 text-[#171717]/60 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search posters, anime, cars, minimalist..."
              autoFocus
              className="w-full px-3 py-3 text-sm bg-transparent outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="px-3 text-xs font-semibold uppercase tracking-wider text-[#171717]/60 hover:text-[#171717] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          <p className="mt-2 text-xs text-[#171717]/60" role="status">
            {matchingProducts.length}{" "}
            {matchingProducts.length === 1 ? "result" : "results"}
          </p>
        </form>

        <div className="flex-1 overflow-y-auto drawer-scroll px-6 py-5 space-y-6">
          {suggestions.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#171717]/50 mb-2.5">
                Suggestions
              </p>
              <ul className="space-y-1.5">
                {suggestions.map((s) => (
                  <li key={s}>
                    <Link
                      href={`/search?q=${encodeURIComponent(s)}`}
                      onClick={() => setActiveDrawer(null)}
                      className="text-sm hover:text-[#E42E2D] transition-colors inline-block"
                    >
                      <HighlightMatch text={s} query={query} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#171717]/50 mb-3">
              Products
            </p>
            {matchingProducts.length === 0 ? (
              <p className="text-sm text-[#171717]/70">
                No posters found matching &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <div className="space-y-3">
                {matchingProducts.slice(0, 8).map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    onClick={() => setActiveDrawer(null)}
                    className="flex items-center gap-3.5 p-2 bg-white border border-[#171717]/10 hover:border-[#171717] transition-colors"
                  >
                    <div className="w-14 h-[72px] shrink-0 bg-[#171717] overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] uppercase tracking-wider text-[#171717]/50">
                        {p.categoryName}
                      </p>
                      <p className="font-medium text-sm text-[#171717] truncate">
                        {p.title}
                      </p>
                      <p className="text-xs mt-1 flex items-center gap-2">
                        <span className="font-bold text-[#E11D48]">
                          {formatINR(p.baseSalePrice)}
                        </span>
                        <span className="line-through text-[#171717]/45">
                          {formatINR(p.baseRegularPrice)}
                        </span>
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-5 border-t border-[#171717]/10 bg-white">
          <Link
            href={`/search?q=${encodeURIComponent(query.trim())}`}
            onClick={() => setActiveDrawer(null)}
            className="w-full flex items-center justify-center gap-2 bg-[#171717] text-white py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#E42E2D] hover:text-[#171717] transition-colors"
          >
            <span>View all results</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
