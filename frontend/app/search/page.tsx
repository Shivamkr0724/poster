"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { PRODUCTS } from "@/lib/data";
import { ProductGrid } from "@/components/ProductGrid";
import { SearchIcon } from "@/components/Icons";

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQ = searchParams.get("q") ?? "";
  const [input, setInput] = useState(initialQ);

  const query = (searchParams.get("q") ?? "").trim().toLowerCase();

  const results = useMemo(() => {
    if (!query) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query))
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(input.trim())}`);
  };

  return (
    <div className="bg-[#FBFAF8] min-h-[70vh]">
      <div className="bg-[#141414] text-[#CDFF65] py-10">
        <div className="page-container space-y-4">
          <h1 className="font-heading text-4xl md:text-5xl font-medium uppercase">
            Search Posters
          </h1>
          <form
            onSubmit={handleSubmit}
            className="flex max-w-xl bg-white text-[#171717]"
          >
            <div className="flex items-center pl-3.5 text-[#171717]/60">
              <SearchIcon className="w-4 h-4" />
            </div>
            <input
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search anime, movies, minimalist, cars..."
              className="flex-1 px-3 py-3 text-sm outline-none"
            />
            <button
              type="submit"
              className="bg-[#E42E2D] text-[#171717] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#CDFF65] transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="page-container py-10">
        <p className="text-sm text-[#171717]/70 mb-6" role="status">
          {results.length} {results.length === 1 ? "result" : "results"}
          {query ? ` for "${searchParams.get("q")}"` : ""}
        </p>

        {results.length === 0 ? (
          <div className="p-12 bg-white border border-[#171717]/15 text-center">
            <p className="font-heading text-2xl uppercase">
              No posters matched your search
            </p>
            <p className="text-sm text-[#171717]/65 mt-1">
              Try searching for Anime, Minimalist, Vintage, Cars, or Gaming.
            </p>
          </div>
        ) : (
          <ProductGrid products={results} columns={4} />
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="page-container py-16 text-sm">Loading search...</div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
