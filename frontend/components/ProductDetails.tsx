"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  PosterFinish,
  PosterFrame,
  PosterOrientation,
  PosterProduct,
  PosterSize,
} from "@/lib/types";
import {
  ADDON_PRODUCTS,
  PRODUCTS,
  computeVariantPrice,
  formatINR,
} from "@/lib/data";
import { useStore } from "./StoreProvider";
import { ProductGallery } from "./ProductGallery";
import { ProductGrid } from "./ProductGrid";
import { ChevronDownIcon, HomeIcon, StarIcon } from "./Icons";

export function ProductDetails({ product }: { product: PosterProduct }) {
  const { addToCart, addAddonToCart, trackProductView } = useStore();

  const firstAvailableSize =
    product.sizes.find((s) => !product.soldOutSizes?.includes(s)) ?? "A3";

  const [size, setSize] = useState<PosterSize>(firstAvailableSize);
  const [orientation, setOrientation] =
    useState<PosterOrientation>("Portrait");
  const [finish, setFinish] = useState<PosterFinish>("Matte");
  const [frame, setFrame] = useState<PosterFrame>("Without frame");
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    "description"
  );

  useEffect(() => {
    trackProductView(product);
  }, [product, trackProductView]);

  const salePrice = computeVariantPrice(
    product.baseSalePrice,
    size,
    finish,
    frame
  );
  const regularPrice = computeVariantPrice(
    product.baseRegularPrice,
    size,
    finish,
    frame
  );

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).concat(
    PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    )
  ).slice(0, 4);

  return (
    <div className="bg-[#FBFAF8]">
      <div className="page-container py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-7">
          <ProductGallery
            images={[product.image, product.secondaryImage]}
            title={product.title}
            frame={frame}
            orientation={orientation}
          />
        </div>

        {/* Right: Sticky Details */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          {/* Breadcrumbs */}
          <nav aria-label="breadcrumbs" className="text-xs text-[#171717]/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link
                  href="/"
                  aria-label="Back to the frontpage"
                  className="hover:text-[#171717]"
                >
                  <HomeIcon className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/collections/all" className="hover:text-[#171717]">
                  Collections
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link
                  href={`/collections/${product.category}`}
                  className="hover:text-[#171717]"
                >
                  {product.categoryName}
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#171717] font-medium truncate max-w-[200px]">
                {product.title}
              </li>
            </ol>
          </nav>

          {/* Title & Price */}
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-heading text-3xl md:text-4xl font-medium uppercase leading-[1.02]">
              {product.title}
            </h1>
            <div className="text-right shrink-0">
              <p className="text-xl font-bold text-[#E11D48]">
                {formatINR(salePrice)}
              </p>
              <p className="text-sm text-[#171717]/50 strike-diagonal">
                {formatINR(regularPrice)}
              </p>
            </div>
          </div>

          {/* Attribute 1: Size */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2">
              Poster Size:{" "}
              <span className="font-normal text-[#171717]/75">{size}</span>
            </p>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((s) => {
                const soldOut = product.soldOutSizes?.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={soldOut}
                    onClick={() => setSize(s)}
                    className={`py-2.5 text-xs font-semibold border transition-colors ${
                      soldOut
                        ? "border-[#BE123C]/30 text-[#171717]/35 line-through cursor-not-allowed bg-white"
                        : size === s
                        ? "border-2 border-[#171717] bg-white cursor-pointer"
                        : "border-[#171717]/20 bg-white hover:border-[#171717] cursor-pointer"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Attribute 2: Orientation */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2">
              Orientation:{" "}
              <span className="font-normal text-[#171717]/75">
                {orientation}
              </span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {product.orientations.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOrientation(o)}
                  className={`py-2.5 text-xs font-semibold border cursor-pointer ${
                    orientation === o
                      ? "border-2 border-[#171717] bg-white"
                      : "border-[#171717]/20 bg-white hover:border-[#171717]"
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* Attribute 3: Finish */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2">
              Finish:{" "}
              <span className="font-normal text-[#171717]/75">{finish}</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {product.finishes.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFinish(f)}
                  className={`py-2.5 text-xs font-semibold border cursor-pointer ${
                    finish === f
                      ? "border-2 border-[#171717] bg-white"
                      : "border-[#171717]/20 bg-white hover:border-[#171717]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Attribute 4: Frame */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2">
              Frame:{" "}
              <span className="font-normal text-[#171717]/75">{frame}</span>
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {product.frames.map((fr) => (
                <button
                  key={fr}
                  type="button"
                  onClick={() => setFrame(fr)}
                  className={`py-2.5 px-2 text-xs font-semibold border cursor-pointer ${
                    frame === fr
                      ? "border-2 border-[#171717] bg-white"
                      : "border-[#171717]/20 bg-white hover:border-[#171717]"
                  }`}
                >
                  {fr}
                </button>
              ))}
            </div>
          </div>

          {/* Stock Status Pill */}
          <div>
            {product.inStock ? (
              <span
                role="status"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1F4EC] text-[#4D7C0F] text-xs font-semibold"
              >
                <span className="w-2 h-2 rounded-full bg-[#4D7C0F]" />
                {product.stockCount <= 5
                  ? `Hurry, only ${product.stockCount} prints left in stock!`
                  : "In stock, ready to ship"}
              </span>
            ) : (
              <span
                role="status"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF1F2] text-[#BE123C] text-xs font-semibold"
              >
                <span className="w-2 h-2 rounded-full bg-[#BE123C]" />
                Currently sold out
              </span>
            )}
          </div>

          {/* Quantity + ADD TO CART */}
          <div className="flex gap-3">
            <div className="inline-flex items-center border border-[#171717]/25 bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-11 h-12 flex items-center justify-center text-base hover:bg-[#171717]/5 cursor-pointer"
              >
                −
              </button>
              <span className="w-9 text-center text-sm font-semibold">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="w-11 h-12 flex items-center justify-center text-base hover:bg-[#171717]/5 cursor-pointer"
              >
                +
              </button>
            </div>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() =>
                addToCart(product, {
                  size,
                  orientation,
                  finish,
                  frame,
                  quantity: qty,
                })
              }
              className="flex-1 bg-[#E42E2D] text-[#171717] py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-[#171717] hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
            >
              {product.inStock ? "ADD TO CART" : "SOLD OUT"}
            </button>
          </div>

          {/* PAIR IT WITH: Complementary Upsells */}
          <div className="pt-2 space-y-2.5">
            <h2 className="font-heading text-base font-semibold uppercase tracking-wide">
              PAIR IT WITH:
            </h2>
            <div className="space-y-2">
              {ADDON_PRODUCTS.map((addon) => (
                <div
                  key={addon.id}
                  className="flex items-center justify-between gap-3 p-2.5 bg-white border border-[#171717]/20"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={addon.image}
                      alt={addon.title}
                      className="w-12 h-12 object-cover bg-[#171717] shrink-0"
                    />
                    <span className="text-xs font-medium truncate">
                      {addon.title}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => addAddonToCart(addon)}
                    className="bg-[#171717] text-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider hover:bg-[#E42E2D] hover:text-[#171717] transition-colors shrink-0 cursor-pointer"
                  >
                    ADD {formatINR(addon.price)}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Accordions */}
          <div className="border-t border-[#171717]/15 divide-y divide-[#171717]/15">
            {[
              {
                id: "description",
                title: "Description",
                content: `${product.description} ${product.paperSpec}.`,
              },
              {
                id: "shipping",
                title: "Shipping Policy",
                content:
                  "All prints and framed editions ship within 24–36 hours in crush-proof kraft tubes or reinforced corner-guarded boxes. Free shipping on orders above ₹999.",
              },
              {
                id: "returns",
                title: "Return Policy",
                content:
                  "7-day hassle-free replacement for any transit damage or print defect. Unframed prints must be returned in their original protective tube.",
              },
            ].map((acc) => {
              const isOpen = openAccordion === acc.id;
              return (
                <div key={acc.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenAccordion(isOpen ? null : acc.id)
                    }
                    className="w-full py-3.5 flex items-center justify-between text-sm font-semibold text-left cursor-pointer"
                  >
                    <span>{acc.title}</span>
                    <ChevronDownIcon
                      className={`w-4 h-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-xs leading-relaxed text-[#171717]/75">
                      {acc.content}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="border-t border-[#171717]/10 py-12 md:py-16 bg-white">
        <div className="page-container max-w-4xl">
          <h2 className="font-heading text-2xl md:text-3xl font-medium uppercase text-center mb-6">
            Customer Reviews
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-8 border-b border-[#171717]/10">
            <div className="flex items-center gap-1 text-[#171717]">
              {[1, 2, 3, 4, 5].map((i) => (
                <StarIcon
                  key={i}
                  filled={i <= Math.round(product.rating)}
                  className="w-5 h-5"
                />
              ))}
            </div>
            <p className="text-sm font-medium">
              {product.rating.toFixed(2)} out of 5 · Based on{" "}
              {product.reviewCount} reviews
            </p>
          </div>

          {product.reviews.length > 0 ? (
            <div className="divide-y divide-[#171717]/10">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="py-5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <StarIcon
                          key={i}
                          filled={i <= rev.rating}
                          className="w-3.5 h-3.5"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#171717]/50">{rev.date}</span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4D7C0F]">
                    {rev.author} {rev.verified ? "· Verified Collector" : ""}
                  </p>
                  <p className="text-sm font-semibold">{rev.title}</p>
                  <p className="text-sm text-[#171717]/75">{rev.body}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-sm text-[#171717]/60 pt-6">
              Verified collector reviews for this edition are synced at
              delivery.
            </p>
          )}
        </div>
      </section>

      {/* YOU MAY ALSO LIKE */}
      <section className="border-t border-[#171717]/10 py-14 bg-[#FBFAF8]">
        <div className="page-container">
          <h2 className="font-heading text-3xl md:text-4xl font-medium uppercase mb-8">
            YOU MAY ALSO LIKE
          </h2>
          <ProductGrid products={related} columns={4} />
        </div>
      </section>
    </div>
  );
}
