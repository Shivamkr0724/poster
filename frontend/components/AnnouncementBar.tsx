import React from "react";
import Link from "next/link";
import { ClockIcon, InstagramIcon } from "./Icons";

export function AnnouncementBar() {
  return (
    <div
      role="navigation"
      aria-label="Announcement bar"
      className="w-full bg-[#000000] text-[#E42E2D] border-b border-white/10"
    >
      <div className="page-container h-11 flex items-center justify-between text-xs md:text-[13px] font-medium tracking-wider uppercase">
        <div className="hidden sm:block w-6" />
        <p className="flex items-center gap-2 mx-auto text-center font-semibold">
          <ClockIcon className="w-4 h-4 shrink-0" />
          <span>
            COLLECTOR DROP: USE CODE{" "}
            <span className="underline underline-offset-2">DEEWARS15</span> FOR
            15% OFF · FREE SHIPPING ABOVE ₹999
          </span>
        </p>
        <Link
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="DEE:WARS on Instagram"
          className="text-[#E42E2D] hover:opacity-80 transition-opacity"
        >
          <InstagramIcon className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
