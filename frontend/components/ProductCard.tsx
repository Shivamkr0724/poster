"use client";

import React from "react";
import Link from "next/link";
import { PosterProduct } from "@/lib/types";
import { formatINR, getDiscountPercent } from "@/lib/data";
import { useStore } from "./StoreProvider";
import { EyeIcon } from "./Icons";

export function ProductCard({ product }: { product: PosterProduct }) {
  const { openQuickView } = useStore();
  const discount = getDiscountPercent(
    product.baseSalePrice,
    product.baseRegularPrice
  );

  return (
    <article className="group flex flex-col relative">
      {/* Portrait Media Container */}
      <div className="relative aspect-[3/4] bg-[#171717] overflow-hidden">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.secondaryImage && (
            <img
              src={product.secondaryImage}
              alt=""
              aria-hidden="true"
              className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}
        </Link>

        {/* Save XX% Badge */}
        {discount > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-[#E11D48] text-white text-[11px] font-bold px-2.5 py-1 tracking-wide z-10">
            Save {discount}%
          </span>
        )}

        {/* View Quick-View Trigger */}
        <button
          type="button"
          aria-label={`View ${product.title}`}
          onClick={() => openQuickView(product)}
          className="absolute top-2.5 right-2.5 w-8 h-8 bg-[#FBFAF8]/90 text-[#171717] flex items-center justify-center opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity hover:bg-[#CDFF65] z-10 cursor-pointer"
        >
          <EyeIcon className="w-4 h-4" />
        </button>

        {/* Choose Options / Sold Out Bar */}
        <div className="absolute inset-x-0 bottom-0 p-2.5 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-200 z-10">
          {product.inStock ? (
            <button
              type="button"
              aria-label={`Choose options for ${product.title}`}
              onClick={() => openQuickView(product)}
              className="w-full bg-[#171717] text-white py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#E42E2D] hover:text-[#171717] transition-colors cursor-pointer"
            >
              Choose options
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="w-full bg-[#171717]/80 text-white/70 py-2.5 text-xs font-bold uppercase tracking-wider cursor-not-allowed"
            >
              Sold Out
            </button>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="pt-3 text-center space-y-1">
        <Link
          href={`/products/${product.slug}`}
          className="block font-medium text-sm md:text-[15px] leading-snug text-[#171717] hover:text-[#E42E2D] transition-colors line-clamp-2"
        >
          {product.title}
        </Link>
        <p className="text-xs md:text-sm flex items-center justify-center gap-2">
          <span className="font-bold text-[#E11D48]">
            {formatINR(product.baseSalePrice)}
          </span>
          {product.baseRegularPrice > product.baseSalePrice && (
            <span className="text-[#171717]/50 strike-diagonal">
              {formatINR(product.baseRegularPrice)}
            </span>
          )}
        </p>
      </div>
    </article>
  );
}
