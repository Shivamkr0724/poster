"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  PosterFinish,
  PosterFrame,
  PosterOrientation,
  PosterSize,
} from "@/lib/types";
import { computeVariantPrice, formatINR } from "@/lib/data";
import { useStore } from "./StoreProvider";
import { CloseIcon, StarIcon } from "./Icons";

export function ProductQuickView() {
  const { activeDrawer, setActiveDrawer, quickViewProduct, addToCart } =
    useStore();

  const [size, setSize] = useState<PosterSize>("A3");
  const [orientation, setOrientation] =
    useState<PosterOrientation>("Portrait");
  const [finish, setFinish] = useState<PosterFinish>("Matte");
  const [frame, setFrame] = useState<PosterFrame>("Without frame");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      const firstAvailSize =
        quickViewProduct.sizes.find(
          (s) => !quickViewProduct.soldOutSizes?.includes(s)
        ) ?? "A3";
      setSize(firstAvailSize);
      setOrientation("Portrait");
      setFinish("Matte");
      setFrame("Without frame");
      setQty(1);
    }
  }, [quickViewProduct]);

  if (activeDrawer !== "quickView" || !quickViewProduct) return null;

  const p = quickViewProduct;
  const price = computeVariantPrice(p.baseSalePrice, size, finish, frame);
  const regularPrice = computeVariantPrice(
    p.baseRegularPrice,
    size,
    finish,
    frame
  );

  const frameBorderClass =
    frame === "Black"
      ? "p-2.5 bg-[#171717]"
      : frame === "White"
      ? "p-2.5 bg-white border border-[#171717]/20"
      : frame === "Wooden"
      ? "p-2.5 bg-[#8B5A2B]"
      : "";

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#171717]/60"
        onClick={() => setActiveDrawer(null)}
      />
      <div
        role="dialog"
        aria-label={`Choose options for ${p.title}`}
        aria-modal="true"
        className="relative z-10 w-full max-w-lg bg-[#F6F7F4] text-[#171717] h-full flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#171717]/10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#171717]/60">
            Quick View
          </span>
          <button
            type="button"
            aria-label="Close quick view"
            onClick={() => setActiveDrawer(null)}
            className="p-1.5 hover:bg-[#171717]/10 cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto drawer-scroll px-6 py-5 space-y-5">
          {/* Preview image */}
          <div className="flex justify-center bg-white p-4 border border-[#171717]/10">
            <div
              className={`w-48 transition-all duration-200 ${frameBorderClass} ${
                orientation === "Landscape" ? "aspect-[4/3]" : "aspect-[3/4]"
              }`}
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-[#171717]/55">
              DEE:WARS · {p.categoryName}
            </p>
            <h2 className="font-heading text-2xl font-semibold uppercase mt-1">
              {p.title}
            </h2>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-lg font-bold text-[#E11D48]">
                {formatINR(price)}
              </span>
              <span className="text-sm text-[#171717]/50 strike-diagonal">
                {formatINR(regularPrice)}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex text-[#171717]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon
                    key={i}
                    filled={i <= Math.round(p.rating)}
                    className="w-3.5 h-3.5"
                  />
                ))}
              </div>
              <span className="text-xs text-[#171717]/60">
                {p.rating.toFixed(1)} ({p.reviewCount} reviews)
              </span>
            </div>
          </div>

          {/* Size */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2">
              Poster Size: <span className="font-normal">{size}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => {
                const soldOut = p.soldOutSizes?.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={soldOut}
                    onClick={() => setSize(s)}
                    className={`px-4 py-2 text-xs font-semibold border transition-colors ${
                      soldOut
                        ? "border-[#BE123C]/30 text-[#171717]/40 line-through cursor-not-allowed"
                        : size === s
                        ? "border-2 border-[#171717] bg-white cursor-pointer"
                        : "border-[#171717]/25 bg-white hover:border-[#171717] cursor-pointer"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Orientation */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2">
              Orientation: <span className="font-normal">{orientation}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {p.orientations.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOrientation(o)}
                  className={`px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
                    orientation === o
                      ? "border-2 border-[#171717] bg-white"
                      : "border-[#171717]/25 bg-white hover:border-[#171717]"
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* Finish */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2">
              Finish: <span className="font-normal">{finish}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {p.finishes.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFinish(f)}
                  className={`px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
                    finish === f
                      ? "border-2 border-[#171717] bg-white"
                      : "border-[#171717]/25 bg-white hover:border-[#171717]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Frame */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2">
              Frame: <span className="font-normal">{frame}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {p.frames.map((fr) => (
                <button
                  key={fr}
                  type="button"
                  onClick={() => setFrame(fr)}
                  className={`px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
                    frame === fr
                      ? "border-2 border-[#171717] bg-white"
                      : "border-[#171717]/25 bg-white hover:border-[#171717]"
                  }`}
                >
                  {fr}
                </button>
              ))}
            </div>
          </div>

          {p.inStock && p.stockCount <= 6 && (
            <p
              role="status"
              className="text-xs font-semibold text-[#E11D48] bg-[#FFF1F2] px-3 py-2 border border-[#E11D48]/20"
            >
              Hurry, only {p.stockCount} prints left in stock!
            </p>
          )}
        </div>

        <div className="p-5 border-t border-[#171717]/10 bg-white space-y-3">
          <div className="flex gap-2.5">
            <div className="inline-flex items-center border border-[#171717]/25">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-11 flex items-center justify-center hover:bg-[#171717]/5 cursor-pointer"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-semibold">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-11 flex items-center justify-center hover:bg-[#171717]/5 cursor-pointer"
              >
                +
              </button>
            </div>
            <button
              type="button"
              disabled={!p.inStock}
              onClick={() =>
                addToCart(p, {
                  size,
                  orientation,
                  finish,
                  frame,
                  quantity: qty,
                })
              }
              className="flex-1 bg-[#E42E2D] text-[#171717] py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#171717] hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
            >
              {p.inStock ? "Add to cart" : "Sold Out"}
            </button>
          </div>
          <Link
            href={`/products/${p.slug}`}
            onClick={() => setActiveDrawer(null)}
            className="block text-center text-xs font-semibold uppercase tracking-wider underline underline-offset-4 text-[#171717]/75 hover:text-[#E42E2D]"
          >
            View full details
          </Link>
        </div>
      </div>
    </div>
  );
}
