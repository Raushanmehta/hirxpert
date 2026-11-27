"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/data";

export default function CtaSection() {
  const [hoveredPanel, setHoveredPanel] = useState<number | null>(null);
  const { ctaPanels } = siteData;

  return (
    <section className="w-full font-sans select-none overflow-hidden bg-[#0a1e17]">
      {/* 4 Full-Width Interconnected Responsive Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full">
        {ctaPanels.map((panel) => {
          const isTop = panel.tagPosition === "top";

          return (
            <Link
              key={panel.id}
              href={panel.href}
              onMouseEnter={() => setHoveredPanel(panel.id)}
              onMouseLeave={() => setHoveredPanel(null)}
              className="relative h-[340px] sm:h-[400px] lg:h-[440px] w-full overflow-hidden group border-r border-white/10 last:border-r-0 cursor-pointer block"
            >
              {/* Background Image with Dark Teal Tint Filter */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={panel.image}
                  alt={panel.title}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center filter grayscale-[30%] contrast-[110%] transition-transform duration-700 group-hover:scale-105"
                />

                {/* Dark Teal / Emerald Gradient Mask Overlay */}
                <div className="absolute inset-0 bg-[#0f4c3a]/75 mix-blend-multiply transition-opacity duration-300 group-hover:bg-[#0f4c3a]/65" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061812]/95 via-transparent to-[#061812]/80" />
              </div>

              {/* Top Area: Holds either the Large Transparent Number (for bottom tag panels) or the Tag & Title (for top tag panels) */}
              <div className="relative z-10 p-7 sm:p-9 flex flex-col justify-between h-full">
                
                {/* TOP ROW */}
                <div>
                  {isTop ? (
                    // Top Tag & Headline
                    <div className="flex flex-col items-center text-center">
                      <span className="inline-block px-4 py-1 rounded-full border border-[#f6cc66]/70 text-[#f6cc66] text-xs font-semibold tracking-wider mb-4">
                        {panel.tag}
                      </span>
                      <h3 className="text-white text-lg sm:text-[21px] font-bold leading-snug tracking-tight max-w-[240px] group-hover:text-[#f6cc66] transition-colors">
                        {panel.title}
                      </h3>
                    </div>
                  ) : (
                    // Large Transparent Number (e.g. 01, 03) at top center
                    <div className="flex justify-center">
                      <span className="text-5xl sm:text-6xl lg:text-[72px] font-extrabold text-white/35 font-sans tracking-tight">
                        {panel.number}
                      </span>
                    </div>
                  )}
                </div>

                {/* BOTTOM ROW */}
                <div>
                  {isTop ? (
                    // Large Transparent Number (e.g. 02, 04) at bottom center
                    <div className="flex justify-center">
                      <span className="text-5xl sm:text-6xl lg:text-[72px] font-extrabold text-white/35 font-sans tracking-tight">
                        {panel.number}
                      </span>
                    </div>
                  ) : (
                    // Bottom Tag & Headline
                    <div className="flex flex-col items-center text-center">
                      <span className="inline-block px-4 py-1 rounded-full border border-[#f6cc66]/70 text-[#f6cc66] text-xs font-semibold tracking-wider mb-4">
                        {panel.tag}
                      </span>
                      <h3 className="text-white text-lg sm:text-[21px] font-bold leading-snug tracking-tight max-w-[240px] group-hover:text-[#f6cc66] transition-colors">
                        {panel.title}
                      </h3>
                    </div>
                  )}
                </div>

              </div>

              {/* Hover Indicator Border Bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-[#f6cc66] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center z-20" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
