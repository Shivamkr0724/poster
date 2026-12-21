"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-[#FBFAF8]">
      <div className="bg-[#141414] text-[#CDFF65] py-10">
        <div className="page-container">
          <h1 className="font-heading text-4xl md:text-5xl font-medium uppercase">
            Contact Us
          </h1>
          <p className="text-sm text-white/75 mt-2 max-w-xl">
            Questions about custom poster sizes, bulk studio orders, or
            framing? Our team in Mumbai, MH is here to help.
          </p>
        </div>
      </div>

      <div className="page-container py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 bg-white border border-[#171717]/15 p-6 md:p-8">
          {sent ? (
            <div className="p-6 bg-[#F1F4EC] text-[#4D7C0F] border border-[#4D7C0F]/25 space-y-2">
              <p className="font-heading text-xl uppercase font-semibold">
                Message Received
              </p>
              <p className="text-sm">
                Thank you for reaching out to DEE:WARS. We respond to all
                inquiries within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2.5 text-sm border border-[#171717]/25 outline-none focus:border-[#171717]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-3 py-2.5 text-sm border border-[#171717]/25 outline-none focus:border-[#171717]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-3 py-2.5 text-sm border border-[#171717]/25 outline-none focus:border-[#171717]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                    Subject
                  </label>
                  <select className="w-full px-3 py-2.5 text-sm border border-[#171717]/25 bg-white outline-none focus:border-[#171717]">
                    <option value="Product">Product &amp; Framing</option>
                    <option value="Order">Order Status</option>
                    <option value="Press">Bulk / Studio</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  className="w-full px-3 py-2.5 text-sm border border-[#171717]/25 outline-none focus:border-[#171717]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#171717] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-[#E42E2D] hover:text-[#171717] transition-colors cursor-pointer"
              >
                Send message
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#171717]/15 p-6 space-y-3">
            <h2 className="font-heading text-xl font-semibold uppercase">
              Studio Support
            </h2>
            <p className="text-sm text-[#171717]/75">
              Email:{" "}
              <a
                href="mailto:support@deewars.in"
                className="font-semibold underline hover:text-[#E42E2D]"
              >
                support@deewars.in
              </a>
            </p>
            <p className="text-sm text-[#171717]/75">
              Location: Mumbai, Maharashtra, India
            </p>
            <p className="text-sm text-[#171717]/75">
              Dispatch Hours: Mon–Sat, 10:00 AM – 6:30 PM IST
            </p>
          </div>

          <div className="bg-[#141414] text-white p-6 space-y-3">
            <h3 className="font-heading text-lg font-semibold uppercase text-[#CDFF65]">
              Quick Policy Links
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/pages/return-policy" className="hover:text-[#CDFF65]">
                  Shipping &amp; Return Policy →
                </Link>
              </li>
              <li>
                <Link
                  href="/pages/cancellation-policy"
                  className="hover:text-[#CDFF65]"
                >
                  Cancellation Policy →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
