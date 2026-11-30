"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteData } from "@/data";

export default function CtaSection() {
  const [hoveredPanel, setHoveredPanel] = useState<number | null>(null);
  const { ctaPanels } = siteData;

  return (
    <section className="w-full font-sans select-none overflow-hidden bg-[#0a1e17]">
      {/* 
        Always keep all 4 cards side-by-side in 1 single row (grid-cols-4), 
        even when browser zooms in, ensuring it NEVER breaks down to 2 columns!
      */}
      <div className="grid grid-cols-4 w-full">
        {ctaPanels.map((panel) => {
          const isTop = panel.tagPosition === "top";

          return (
            <Link
              key={panel.id}
              href={panel.href}
              onMouseEnter={() => setHoveredPanel(panel.id)}
              onMouseLeave={() => setHoveredPanel(null)}
              className="relative w-full h-[220px] sm:h-[280px] md:h-[320px] lg:h-[360px] xl:h-[400px] overflow-hidden group border-r border-white/10 last:border-r-0 cursor-pointer flex flex-col justify-between"
            >
              {/* Background image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={panel.image}
                  alt={panel.title}
                  fill
                  priority
                  sizes="25vw"
                  className="object-cover object-center filter grayscale-[30%] contrast-[110%] transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-[#0f4c3a]/75 mix-blend-multiply transition-opacity duration-300 group-hover:bg-[#0f4c3a]/65" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061812]/95 via-transparent to-[#061812]/80" />
              </div>

              {/* Panel content */}
              <div className="relative z-10 p-3 sm:p-5 md:p-6 lg:p-7 xl:p-9 flex flex-col justify-between h-full w-full">
                
                {/* Top slot */}
                <div>
                  {isTop ? (
                    <div className="flex flex-col items-center text-center">
                      <span className="inline-block px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full border border-[#f6cc66]/70 text-[#f6cc66] text-[10px] sm:text-xs font-semibold tracking-wider mb-2 sm:mb-3">
                        {panel.tag}
                      </span>
                      <h3 className="text-white text-xs sm:text-base md:text-lg xl:text-[21px] font-bold leading-snug tracking-tight max-w-[240px] group-hover:text-[#f6cc66] transition-colors line-clamp-2 sm:line-clamp-none">
                        {panel.title}
                      </h3>
                    </div>
                  ) : (
                    <div className="flex justify-center pt-1 sm:pt-2">
                      <span className="text-3xl sm:text-5xl md:text-6xl lg:text-[72px] font-extrabold text-white/35 font-sans tracking-tight select-none">
                        {panel.number}
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom slot */}
                <div>
                  {isTop ? (
                    <div className="flex justify-center pb-1 sm:pb-2">
                      <span className="text-3xl sm:text-5xl md:text-6xl lg:text-[72px] font-extrabold text-white/35 font-sans tracking-tight select-none">
                        {panel.number}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-center">
                      <span className="inline-block px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full border border-[#f6cc66]/70 text-[#f6cc66] text-[10px] sm:text-xs font-semibold tracking-wider mb-2 sm:mb-3">
                        {panel.tag}
                      </span>
                      <h3 className="text-white text-xs sm:text-base md:text-lg xl:text-[21px] font-bold leading-snug tracking-tight max-w-[240px] group-hover:text-[#f6cc66] transition-colors line-clamp-2 sm:line-clamp-none">
                        {panel.title}
                      </h3>
                    </div>
                  )}
                </div>

              </div>

              {/* Hover indicator underline bar */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-[#f6cc66] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center z-20" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
