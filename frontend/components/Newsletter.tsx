"use client";

import React, { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-[#FBFAF8]/85">
        Stay in the loop with our weekly poster drops
      </p>
      {subscribed ? (
        <p className="text-xs font-semibold text-[#CDFF65] py-2">
          Subscribed! Watch your inbox for our next collector release.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex max-w-sm">
          <input
            type="email"
            required
            aria-label="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-3.5 py-2.5 text-sm bg-white/10 text-white placeholder:text-white/50 border border-white/20 outline-none focus:border-[#CDFF65]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#E42E2D] text-[#171717] text-xs font-bold uppercase tracking-wider hover:bg-[#CDFF65] transition-colors cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
