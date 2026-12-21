"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ADDON_PRODUCTS, CATEGORIES, formatINR } from "@/lib/data";
import { useStore } from "./StoreProvider";
import { CloseIcon } from "./Icons";
import { CheckoutSessionPayload } from "@/lib/types";

export function CartDrawer() {
  const {
    activeDrawer,
    setActiveDrawer,
    cart,
    cartCount,
    subtotal,
    discountCode,
    discountAmount,
    total,
    freeShippingRemaining,
    freeShippingProgress,
    orderNote,
    setOrderNote,
    applyDiscountCode,
    clearDiscountCode,
    updateQuantity,
    removeItem,
    addAddonToCart,
    recentlyViewed,
    buildCheckoutSessionPayload,
  } = useStore();

  const [tab, setTab] = useState<"cart" | "recent">("cart");
  const [utilityPanel, setUtilityPanel] = useState<
    null | "note" | "discount"
  >(null);
  const [codeInput, setCodeInput] = useState("");
  const [codeFeedback, setCodeFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [checkoutPayload, setCheckoutPayload] =
    useState<CheckoutSessionPayload | null>(null);

  if (activeDrawer !== "cart" && activeDrawer !== "checkoutReady") return null;

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyDiscountCode(codeInput);
    setCodeFeedback(res);
    if (res.ok) setCodeInput("");
  };

  const handleCheckout = () => {
    const payload = buildCheckoutSessionPayload();
    setCheckoutPayload(payload);
    setActiveDrawer("checkoutReady");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#171717]/60"
        onClick={() => {
          setCheckoutPayload(null);
          setActiveDrawer(null);
        }}
      />

      {activeDrawer === "checkoutReady" && checkoutPayload ? (
        <div
          role="dialog"
          aria-label="Checkout Integration Ready"
          aria-modal="true"
          className="relative z-10 w-full max-w-lg bg-[#F6F7F4] text-[#171717] h-full flex flex-col shadow-2xl"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#171717]/15 bg-[#141414] text-white">
            <h2 className="font-heading text-lg font-semibold uppercase">
              Checkout Integration Ready
            </h2>
            <button
              type="button"
              aria-label="Close checkout summary"
              onClick={() => {
                setCheckoutPayload(null);
                setActiveDrawer("cart");
              }}
              className="p-1 hover:opacity-75 cursor-pointer"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 text-sm">
            <div className="p-4 bg-[#F1F4EC] text-[#4D7C0F] border border-[#4D7C0F]/25 text-xs leading-relaxed">
              <strong>Architecture Note:</strong> This storefront prepares a
              structured checkout session payload ready to hand off to a payment
              gateway (Razorpay / Stripe / Shopify Checkout API) without
              simulating a fake payment success.
            </div>
            <div className="bg-white border border-[#171717]/15 p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-[#171717]/65">Items</span>
                <span className="font-semibold">
                  {checkoutPayload.items.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#171717]/65">Subtotal</span>
                <span>{formatINR(checkoutPayload.subtotal)}</span>
              </div>
              {checkoutPayload.discountAmount > 0 && (
                <div className="flex justify-between text-[#E11D48]">
                  <span>Discount ({checkoutPayload.discountCode})</span>
                  <span>-{formatINR(checkoutPayload.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#171717]/65">Shipping</span>
                <span>
                  {checkoutPayload.shippingFee === 0
                    ? "FREE"
                    : formatINR(checkoutPayload.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#171717]/10 font-bold text-base">
                <span>Payable Total</span>
                <span>{formatINR(checkoutPayload.total)}</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#171717]/60 mb-2">
                Checkout Session Payload (JSON)
              </p>
              <pre className="bg-[#141414] text-[#CDFF65] p-3 text-[11px] overflow-x-auto leading-relaxed">
                {JSON.stringify(checkoutPayload, null, 2)}
              </pre>
            </div>
          </div>
          <div className="p-5 border-t border-[#171717]/10 bg-white flex gap-3">
            <button
              type="button"
              onClick={() => {
                setCheckoutPayload(null);
                setActiveDrawer("cart");
              }}
              className="flex-1 border border-[#171717] py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#171717] hover:text-white transition-colors cursor-pointer"
            >
              Back to Cart
            </button>
          </div>
        </div>
      ) : (
        <div
          role="dialog"
          aria-label="Shopping cart"
          aria-modal="true"
          className="relative z-10 w-full max-w-lg bg-[#F6F7F4] text-[#171717] h-full flex flex-col shadow-2xl"
        >
          {/* Tabs Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#171717]/10">
            <div className="flex items-center gap-6" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "cart"}
                onClick={() => setTab("cart")}
                className={`font-heading text-base uppercase font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                  tab === "cart"
                    ? "border-[#171717] text-[#171717]"
                    : "border-transparent text-[#171717]/50 hover:text-[#171717]"
                }`}
              >
                Cart{cartCount > 0 ? ` (${cartCount})` : ""}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "recent"}
                onClick={() => setTab("recent")}
                className={`font-heading text-base uppercase font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                  tab === "recent"
                    ? "border-[#171717] text-[#171717]"
                    : "border-transparent text-[#171717]/50 hover:text-[#171717]"
                }`}
              >
                Recently viewed
              </button>
            </div>
            <button
              type="button"
              aria-label="Close cart"
              onClick={() => setActiveDrawer(null)}
              className="p-1.5 hover:bg-[#171717]/10 cursor-pointer"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {tab === "recent" ? (
            <div className="flex-1 overflow-y-auto drawer-scroll p-6">
              {recentlyViewed.length === 0 ? (
                <p className="text-sm text-[#171717]/65">
                  No recently viewed posters yet. Explore a collection to get
                  started.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {recentlyViewed.map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      onClick={() => setActiveDrawer(null)}
                      className="bg-white border border-[#171717]/10 p-2 hover:border-[#171717] transition-colors"
                    >
                      <div className="aspect-[3/4] bg-[#171717] overflow-hidden mb-2">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-medium truncate">{p.title}</p>
                      <p className="text-xs font-bold text-[#E11D48] mt-0.5">
                        {formatINR(p.baseSalePrice)}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Free shipping bar */}
              {cart.length > 0 && (
                <div className="px-6 py-3 bg-white border-b border-[#171717]/10">
                  <p className="text-xs font-medium mb-1.5">
                    {freeShippingRemaining > 0 ? (
                      <>
                        Spend{" "}
                        <strong className="text-[#E11D48]">
                          {formatINR(freeShippingRemaining)}
                        </strong>{" "}
                        more to reach free shipping!
                      </>
                    ) : (
                      <span className="text-[#4D7C0F] font-semibold">
                        You&apos;ve unlocked FREE shipping!
                      </span>
                    )}
                  </p>
                  <div className="w-full h-1.5 bg-[#171717]/10 overflow-hidden">
                    <div
                      className="h-full bg-[#171717] transition-all duration-300"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Cart Body */}
              <div className="flex-1 overflow-y-auto drawer-scroll px-6 py-5 space-y-5">
                {cart.length === 0 ? (
                  <div className="py-10 text-center space-y-4">
                    <p className="text-base font-medium">
                      Your cart is currently empty.
                    </p>
                    <p className="text-xs text-[#171717]/60">
                      Not sure where to start? Try these collections:
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 pt-2">
                      {CATEGORIES.slice(0, 4).map((c) => (
                        <Link
                          key={c.slug}
                          href={`/collections/${c.slug}`}
                          onClick={() => setActiveDrawer(null)}
                          className="px-4 py-2 bg-[#171717] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#E42E2D] hover:text-[#171717] transition-colors"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <ul className="space-y-4">
                      {cart.map((item) => (
                        <li
                          key={item.key}
                          className="flex gap-3.5 bg-white p-3 border border-[#171717]/10"
                        >
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={() => setActiveDrawer(null)}
                            className="w-16 h-20 shrink-0 bg-[#171717] overflow-hidden"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </Link>
                          <div className="flex-1 min-w-0">
                            <Link
                              href={`/products/${item.slug}`}
                              onClick={() => setActiveDrawer(null)}
                              className="text-sm font-medium hover:text-[#E42E2D] block truncate"
                            >
                              {item.title}
                            </Link>
                            <p className="text-[11px] text-[#171717]/60 mt-0.5">
                              {item.size} · {item.orientation} · {item.finish} ·{" "}
                              {item.frame}
                            </p>
                            <p className="text-sm font-semibold mt-1">
                              {formatINR(item.unitPrice)}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="inline-flex items-center border border-[#171717]/25">
                                <button
                                  type="button"
                                  aria-label={`Decrease quantity for ${item.title}`}
                                  onClick={() =>
                                    updateQuantity(item.key, item.quantity - 1)
                                  }
                                  className="w-7 h-7 flex items-center justify-center text-sm hover:bg-[#171717]/5 cursor-pointer"
                                >
                                  −
                                </button>
                                <span className="w-8 text-center text-xs font-semibold">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase quantity for ${item.title}`}
                                  onClick={() =>
                                    updateQuantity(item.key, item.quantity + 1)
                                  }
                                  className="w-7 h-7 flex items-center justify-center text-sm hover:bg-[#171717]/5 cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                className="text-xs underline text-[#171717]/60 hover:text-[#E11D48] cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* Upsell: You may also like */}
                    <div className="pt-3 border-t border-[#171717]/10">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#171717]/60 mb-2.5">
                        You may also like
                      </p>
                      <div className="space-y-2">
                        {ADDON_PRODUCTS.slice(0, 2).map((addon) => (
                          <div
                            key={addon.id}
                            className="flex items-center justify-between gap-3 bg-white p-2.5 border border-[#171717]/10"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={addon.image}
                                alt={addon.title}
                                className="w-10 h-12 object-cover bg-[#171717] shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-medium truncate">
                                  {addon.title}
                                </p>
                                <p className="text-xs text-[#E11D48] font-semibold">
                                  {formatINR(addon.price)}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => addAddonToCart(addon)}
                              className="px-3 py-1.5 bg-[#171717] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#E42E2D] hover:text-[#171717] transition-colors shrink-0 cursor-pointer"
                            >
                              Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Cart Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-5 bg-white border-t border-[#171717]/10 space-y-3">
                  {/* Utility triggers */}
                  <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
                    <button
                      type="button"
                      onClick={() =>
                        setUtilityPanel((p) => (p === "note" ? null : "note"))
                      }
                      className="underline underline-offset-2 hover:text-[#E42E2D] cursor-pointer"
                    >
                      Order note
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setUtilityPanel((p) =>
                          p === "discount" ? null : "discount"
                        )
                      }
                      className="underline underline-offset-2 hover:text-[#E42E2D] cursor-pointer"
                    >
                      Discount
                    </button>
                    {discountCode && (
                      <span className="ml-auto text-[#4D7C0F] flex items-center gap-1.5">
                        {discountCode} (-{formatINR(discountAmount)})
                        <button
                          type="button"
                          onClick={clearDiscountCode}
                          className="text-[#E11D48] underline cursor-pointer"
                        >
                          ×
                        </button>
                      </span>
                    )}
                  </div>

                  {utilityPanel === "note" && (
                    <div className="p-3 bg-[#F6F7F4] border border-[#171717]/15">
                      <label className="block text-[11px] font-bold uppercase tracking-wider mb-1">
                        Order Note / Gift Message
                      </label>
                      <textarea
                        rows={2}
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder="Add framing instructions or gift message..."
                        className="w-full p-2 text-xs bg-white border border-[#171717]/20 outline-none"
                      />
                    </div>
                  )}

                  {utilityPanel === "discount" && (
                    <form
                      onSubmit={handleApplyDiscount}
                      className="p-3 bg-[#F6F7F4] border border-[#171717]/15 space-y-2"
                    >
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={codeInput}
                          onChange={(e) => setCodeInput(e.target.value)}
                          placeholder="Discount code (e.g. DEEWARS15)"
                          className="flex-1 px-2.5 py-2 text-xs bg-white border border-[#171717]/20 outline-none uppercase"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                      {codeFeedback && (
                        <p
                          className={`text-[11px] ${
                            codeFeedback.ok
                              ? "text-[#4D7C0F]"
                              : "text-[#BE123C]"
                          }`}
                        >
                          {codeFeedback.message}
                        </p>
                      )}
                    </form>
                  )}

                  <div className="space-y-1 text-xs text-[#171717]/65">
                    <p>Taxes included and shipping calculated at checkout.</p>
                    <div className="flex items-center justify-between text-sm font-bold text-[#171717] pt-1">
                      <span>Subtotal</span>
                      <span>
                        {formatINR(
                          discountAmount > 0 ? total : subtotal
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href="/cart"
                      onClick={() => setActiveDrawer(null)}
                      className="text-center border border-[#171717] py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#171717] hover:text-white transition-colors"
                    >
                      View cart
                    </Link>
                    <button
                      type="button"
                      onClick={handleCheckout}
                      className="bg-[#171717] text-white py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#E42E2D] hover:text-[#171717] transition-colors cursor-pointer"
                    >
                      Check out
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
