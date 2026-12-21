"use client";

import React, { useState } from "react";
import { PosterFrame, PosterOrientation } from "@/lib/types";
import { CloseIcon } from "./Icons";

export function ProductGallery({
  images,
  title,
  frame,
  orientation,
}: {
  images: string[];
  title: string;
  frame: PosterFrame;
  orientation: PosterOrientation;
}) {
  const [modalImage, setModalImage] = useState<string | null>(null);

  const frameStyle =
    frame === "Black"
      ? "p-4 bg-[#171717] shadow-xl"
      : frame === "White"
      ? "p-4 bg-white border border-[#171717]/20 shadow-xl"
      : frame === "Wooden"
      ? "p-4 bg-[#8B5A2B] shadow-xl"
      : "";

  const aspectClass =
    orientation === "Landscape" ? "aspect-[4/3]" : "aspect-[3/4]";

  return (
    <>
      <div
        role="region"
        aria-label="Gallery Viewer"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
      >
        {images.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            aria-label={`Open media ${idx + 1} in modal`}
            onClick={() => setModalImage(src)}
            className={`group relative w-full bg-[#EFECE6] p-4 md:p-6 flex items-center justify-center overflow-hidden cursor-zoom-in ${
              idx === 0 ? "md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <div
              className={`w-full max-w-[380px] transition-all duration-300 ${frameStyle} ${aspectClass}`}
            >
              <img
                src={src}
                alt={`${title} view ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <span className="absolute bottom-3 right-3 bg-[#171717]/80 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
              Zoom
            </span>
          </button>
        ))}
      </div>

      {modalImage && (
        <div
          role="dialog"
          aria-label="Media lightbox"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setModalImage(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setModalImage(null)}
            className="absolute top-5 right-5 p-2 bg-white text-[#171717] cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
          <div
            className={`max-w-xl w-full ${frameStyle}`}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={modalImage}
              alt={title}
              className="w-full h-auto max-h-[82vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </>
  );
}
