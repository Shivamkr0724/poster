import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[88vh] md:min-h-screen bg-[#0D0D0D] text-white overflow-hidden flex items-center justify-center pt-20 pb-16">
      {/* Subtle dark editorial grid background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Centered Graphic Poster Centerpiece matching reference Black Friday card */}
      <div className="page-container relative z-10 flex flex-col items-center">
        <div className="w-full max-w-4xl bg-[#050505] border border-white/10 p-6 sm:p-10 md:p-12 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left Bold Display Block */}
          <div className="md:col-span-7 space-y-2">
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.88] text-[#E42E2D] uppercase tracking-tight">
                WALL
                <br />
                POSTER
                <br />
                ARCHIVE
              </h1>
              {/* Starburst Badge */}
              <div className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 bg-[#E42E2D] text-[#050505] rounded-full flex flex-col items-center justify-center text-center p-2 rotate-6">
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  UPTO
                </span>
                <span className="font-heading text-2xl sm:text-3xl font-bold leading-none">
                  50%
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  OFF
                </span>
              </div>
            </div>
          </div>

          {/* Right Red Ticket Card */}
          <div className="md:col-span-5 bg-[#E42E2D] text-[#050505] p-5 sm:p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-baseline justify-between border-b-2 border-[#050505] pb-3">
              <span className="font-heading text-5xl font-bold leading-none">
                A1–A4
              </span>
              <span className="text-xs font-bold uppercase tracking-widest">
                300 GSM
              </span>
            </div>

            <div className="py-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-wider">
              <span>• Anime</span>
              <span>• Minimalist</span>
              <span>• Movies</span>
              <span>• Typography</span>
              <span>• Football</span>
              <span>• Abstract</span>
              <span>• Cars</span>
              <span>• Vintage</span>
              <span>• Music</span>
              <span>• Gaming</span>
            </div>

            <div className="pt-2 border-t-2 border-[#050505] flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
              <span>MATTE &amp; GLOSSY</span>
              <span>FRAMED / UNFRAMED</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-left Outlined CTA matching reference */}
      <div className="page-container absolute bottom-8 left-0 right-0 z-10 flex items-center justify-between">
        <Link
          href="/collections/new-drops"
          className="inline-flex items-center gap-3 border border-[#E42E2D] text-[#E42E2D] px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#E42E2D] hover:text-[#171717] transition-colors"
        >
          <span>SHOP NOW</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
        <span className="hidden sm:inline-block text-xs uppercase tracking-widest text-white/50">
          DEE:WARS GALLERY · 400+ ORIGINAL PRINTS
        </span>
      </div>
    </section>
  );
}
