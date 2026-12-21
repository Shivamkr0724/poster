"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "./StoreProvider";
import { CloseIcon } from "./Icons";

export function AccountModal() {
  const { activeDrawer, setActiveDrawer } = useStore();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (activeDrawer !== "account") return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#171717]/60"
        onClick={() => setActiveDrawer(null)}
      />
      <div
        role="dialog"
        aria-label="Sign in or create account"
        aria-modal="true"
        className="relative z-10 w-full max-w-md bg-[#FBFAF8] text-[#171717] border border-[#171717]/20 shadow-2xl p-6 space-y-5"
      >
        <div className="flex items-center justify-between border-b border-[#171717]/10 pb-3">
          <h2 className="font-heading text-xl font-semibold uppercase">
            Sign in or create account
          </h2>
          <button
            type="button"
            aria-label="Close account modal"
            onClick={() => setActiveDrawer(null)}
            className="p-1 hover:bg-[#171717]/10 cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-4 bg-[#F1F4EC] text-[#4D7C0F] border border-[#4D7C0F]/25 text-sm space-y-2">
            <p className="font-semibold">
              Verification link prepared for {email}.
            </p>
            <p className="text-xs">
              Connect your authentication provider (NextAuth / Clerk / Shopify
              Customer Accounts) to enable live OTP sign-in.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#171717]/25 outline-none focus:border-[#171717]"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-[#171717]/75 cursor-pointer">
              <input type="checkbox" className="accent-[#171717]" />
              <span>Email me with new poster drops and collector offers</span>
            </label>

            <button
              type="submit"
              className="w-full bg-[#171717] text-white py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#E42E2D] hover:text-[#171717] transition-colors cursor-pointer"
            >
              Continue with Email
            </button>
          </form>
        )}

        <div className="pt-3 border-t border-[#171717]/10 flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
          <Link
            href="/cart"
            onClick={() => setActiveDrawer(null)}
            className="hover:text-[#E42E2D]"
          >
            View Cart
          </Link>
          <Link
            href="/pages/contact"
            onClick={() => setActiveDrawer(null)}
            className="hover:text-[#E42E2D]"
          >
            Order Support
          </Link>
        </div>
      </div>
    </div>
  );
}
