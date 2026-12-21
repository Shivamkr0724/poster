"use client";

import React, { useState } from "react";
import Link from "next/link";
import { formatINR } from "@/lib/data";
import { useStore } from "@/components/StoreProvider";
import { CheckoutSessionPayload } from "@/lib/types";

export default function CartPage() {
  const {
    cart,
    subtotal,
    discountCode,
    discountAmount,
    shippingFee,
    total,
    orderNote,
    setOrderNote,
    applyDiscountCode,
    clearDiscountCode,
    updateQuantity,
    removeItem,
    buildCheckoutSessionPayload,
  } = useStore();

  const [codeInput, setCodeInput] = useState("");
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [payload, setPayload] = useState<CheckoutSessionPayload | null>(null);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyDiscountCode(codeInput);
    setFeedback(res);
    if (res.ok) setCodeInput("");
  };

  return (
    <div className="bg-[#FBFAF8] min-h-[70vh]">
      <div className="bg-[#141414] text-[#CDFF65] py-10">
        <div className="page-container">
          <h1 className="font-heading text-4xl md:text-5xl font-medium uppercase">
            Your Cart
          </h1>
        </div>
      </div>

      <div className="page-container py-10">
        {cart.length === 0 ? (
          <div className="py-16 text-center space-y-4 bg-white border border-[#171717]/15">
            <p className="text-lg font-medium">Your cart is currently empty.</p>
            <Link
              href="/collections/all"
              className="inline-block bg-[#171717] text-white px-7 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#E42E2D] hover:text-[#171717] transition-colors"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 bg-white p-4 border border-[#171717]/15"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="w-20 h-28 bg-[#171717] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          className="font-medium text-base hover:text-[#E42E2D]"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-[#171717]/60 mt-1">
                          {item.size} · {item.orientation} · {item.finish} ·{" "}
                          {item.frame}
                        </p>
                      </div>
                      <p className="font-bold text-sm shrink-0">
                        {formatINR(item.unitPrice * item.quantity)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#171717]/25">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#171717]/5 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#171717]/5 cursor-pointer"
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
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 bg-white border border-[#171717]/15 p-6 space-y-5">
              <h2 className="font-heading text-xl font-semibold uppercase">
                Order Summary
              </h2>

              <form onSubmit={handleApply} className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider">
                  Discount Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="DEEWARS15"
                    className="flex-1 px-3 py-2 text-xs border border-[#171717]/25 outline-none uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {feedback && (
                  <p
                    className={`text-xs ${
                      feedback.ok ? "text-[#4D7C0F]" : "text-[#BE123C]"
                    }`}
                  >
                    {feedback.message}
                  </p>
                )}
              </form>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Order Note
                </label>
                <textarea
                  rows={2}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Optional framing or delivery instructions..."
                  className="w-full p-2.5 text-xs border border-[#171717]/25 outline-none"
                />
              </div>

              <div className="space-y-2 text-sm border-t border-[#171717]/10 pt-4">
                <div className="flex justify-between">
                  <span className="text-[#171717]/65">Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {discountCode && (
                  <div className="flex justify-between text-[#E11D48]">
                    <span>
                      Discount ({discountCode}){" "}
                      <button
                        type="button"
                        onClick={clearDiscountCode}
                        className="underline text-xs ml-1 cursor-pointer"
                      >
                        Remove
                      </button>
                    </span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#171717]/65">Shipping</span>
                  <span>
                    {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-base pt-2 border-t border-[#171717]/10">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPayload(buildCheckoutSessionPayload())}
                className="w-full bg-[#E42E2D] text-[#171717] py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-[#171717] hover:text-white transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>

              {payload && (
                <div className="p-3 bg-[#F6F7F4] border border-[#171717]/20 space-y-2">
                  <p className="text-xs font-bold uppercase text-[#4D7C0F]">
                    Checkout Session Payload Ready
                  </p>
                  <pre className="bg-[#141414] text-[#CDFF65] p-2.5 text-[10px] overflow-x-auto max-h-48">
                    {JSON.stringify(payload, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
