"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import { PosterProduct } from "@/lib/types";
import { ProductGrid } from "./ProductGrid";
import { ChevronDownIcon, FilterIcon, HomeIcon } from "./Icons";

type SortKey =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "discount";

export function CollectionClient({
  slug,
  title,
  description,
  initialProducts,
}: {
  slug: string;
  title: string;
  description: string;
  initialProducts: PosterProduct[];
}) {
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPrice, setSelectedPrice] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 12;

  const toggleCategory = (catSlug: string) => {
    setPage(1);
    setSelectedCategories((prev) =>
      prev.includes(catSlug)
        ? prev.filter((c) => c !== catSlug)
        : [...prev, catSlug]
    );
  };

  const filtered = useMemo(() => {
    let list = [...initialProducts];

    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }

    if (selectedPrice === "under-450") {
      list = list.filter((p) => p.baseSalePrice < 450);
    } else if (selectedPrice === "450-550") {
      list = list.filter(
        (p) => p.baseSalePrice >= 450 && p.baseSalePrice <= 550
      );
    } else if (selectedPrice === "above-550") {
      list = list.filter((p) => p.baseSalePrice > 550);
    }

    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.baseSalePrice - b.baseSalePrice);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.baseSalePrice - a.baseSalePrice);
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "discount") {
      list.sort(
        (a, b) =>
          (b.baseRegularPrice - b.baseSalePrice) / b.baseRegularPrice -
          (a.baseRegularPrice - a.baseSalePrice) / a.baseRegularPrice
      );
    }

    return list;
  }, [initialProducts, selectedCategories, selectedPrice, inStockOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const showCategoryFilter =
    slug === "all" || slug === "new-drops" || slug === "clearance-sale";

  return (
    <div>
      {/* Dark Collection Banner with Acid-Lime Heading */}
      <div className="bg-[#141414] text-[#CDFF65] py-10 md:py-14">
        <div className="page-container space-y-3">
          <nav aria-label="breadcrumbs" className="text-xs">
            <ol className="flex items-center gap-2 text-[#CDFF65]/80">
              <li>
                <Link
                  href="/"
                  aria-label="Back to the frontpage"
                  className="inline-flex items-center hover:text-white"
                >
                  <HomeIcon className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>/</li>
              <li className="font-medium text-[#CDFF65]">{title}</li>
            </ol>
          </nav>
          <h1 className="font-heading text-4xl md:text-6xl font-medium uppercase">
            {title}
          </h1>
          <p className="text-sm text-white/70 max-w-2xl">{description}</p>
        </div>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="page-container py-6 border-b border-[#171717]/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 bg-[#CDFF65] text-[#171717] border border-[#171717] px-4 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#171717] hover:text-white transition-colors"
          >
            <FilterIcon className="w-4 h-4" />
            <span>{filtersOpen ? "Hide filters" : "Show filters"}</span>
          </button>
          <span role="status" className="text-sm text-[#171717]/75">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="sort-select"
            className="text-xs font-semibold uppercase tracking-wider text-[#171717]/65"
          >
            Sort by:
          </label>
          <div className="relative">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortKey);
                setPage(1);
              }}
              className="appearance-none bg-[#CDFF65] text-[#171717] border border-[#171717] pl-4 pr-9 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Best Rated</option>
              <option value="discount">Biggest Savings</option>
            </select>
            <ChevronDownIcon className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Sidebar + Grid */}
      <div className="page-container py-8 flex flex-col lg:flex-row gap-8">
        {filtersOpen && (
          <aside className="w-full lg:w-64 shrink-0 space-y-6">
            {showCategoryFilter && (
              <div className="pb-5 border-b border-[#171717]/15">
                <p className="font-heading text-sm font-semibold uppercase tracking-wider mb-3">
                  Category
                </p>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {CATEGORIES.map((c) => (
                    <label
                      key={c.slug}
                      className="flex items-center gap-2.5 text-sm cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(c.slug)}
                        onChange={() => toggleCategory(c.slug)}
                        className="accent-[#171717]"
                      />
                      <span>{c.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="pb-5 border-b border-[#171717]/15">
              <p className="font-heading text-sm font-semibold uppercase tracking-wider mb-3">
                Price
              </p>
              <div className="space-y-2 text-sm">
                {[
                  { id: "all", label: "All Prices" },
                  { id: "under-450", label: "Under Rs. 450" },
                  { id: "450-550", label: "Rs. 450 – Rs. 550" },
                  { id: "above-550", label: "Above Rs. 550" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center gap-2.5 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="price-filter"
                      checked={selectedPrice === opt.id}
                      onChange={() => {
                        setSelectedPrice(opt.id);
                        setPage(1);
                      }}
                      className="accent-[#171717]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pb-5 border-b border-[#171717]/15">
              <label className="flex items-center justify-between text-sm font-medium cursor-pointer">
                <span>In stock only</span>
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => {
                    setInStockOnly(e.target.checked);
                    setPage(1);
                  }}
                  className="accent-[#171717] w-4 h-4"
                />
              </label>
            </div>

            {(selectedCategories.length > 0 ||
              selectedPrice !== "all" ||
              inStockOnly) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedPrice("all");
                  setInStockOnly(false);
                  setPage(1);
                }}
                className="w-full py-2 border border-[#171717] text-xs font-bold uppercase tracking-wider hover:bg-[#171717] hover:text-white transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </aside>
        )}

        <div className="flex-1">
          {paginated.length === 0 ? (
            <div className="py-16 text-center border border-[#171717]/15 bg-white space-y-3">
              <p className="font-heading text-2xl uppercase">
                No posters match these filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedPrice("all");
                  setInStockOnly(false);
                }}
                className="px-5 py-2.5 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <ProductGrid
              products={paginated}
              columns={filtersOpen ? 3 : 4}
            />
          )}

          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pNum = idx + 1;
                return (
                  <button
                    key={pNum}
                    type="button"
                    onClick={() => setPage(pNum)}
                    className={`w-10 h-10 text-xs font-bold border cursor-pointer ${
                      page === pNum
                        ? "bg-[#171717] text-white border-[#171717]"
                        : "bg-white text-[#171717] border-[#171717]/20 hover:border-[#171717]"
                    }`}
                  >
                    {pNum}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
