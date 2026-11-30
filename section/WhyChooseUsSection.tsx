"use client";

import React from "react";
import Image from "next/image";
import { siteData } from "@/data";

export default function WhyChooseUsSection() {
  const { whyChooseUs } = siteData;

  return (
    <section id="why-choose-us" className="relative w-full font-sans select-none overflow-hidden min-h-[580px] lg:min-h-[640px] flex items-center bg-[#0d3f32]">

      {/* Background photo */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/why-choose-us-bg.webp"
          alt="Why Choose Us"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter contrast-[105%]"
        />

        {/* Color overlay */}
        <div className="absolute inset-0 bg-[#0c4335]/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#072c23]/90 via-[#0c4335]/75 to-[#072c23]/90" />
      </div>

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left content */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              {/* Subtitle */}
              <div className="inline-flex items-center gap-2 mb-3.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 text-white/90"
                >
                  <path d="M12 2L9 7h6l-3-5zm-1 6l-2 14h6l-2-14h-2z" />
                </svg>
                <span className="text-[12px] sm:text-[15px] font-bold tracking-[0.16em] uppercase text-white/90">
                  {whyChooseUs.badge}
                </span>
              </div>

              {/* Main headline */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.12] tracking-tight mb-4">
                {whyChooseUs.title}
              </h2>

              {/* 8-word Description */}
              <p className="text-white/80 text-sm sm:text-base leading-relaxed font-normal mb-4 sm:mb-6 max-w-md">
                {(whyChooseUs as any).description || "Smart human resource solutions designed for your business growth."}
              </p>
            </div>

            {/* Showcase image */}
            <div className="relative w-full max-w-[420px] aspect-[4/3] rounded-3xl overflow-hidden border border-white/20 shadow-[0_16px_50px_rgba(0,0,0,0.3)] mt-2 group">
              <Image
                src="/images/why-choose-us-thumb.webp"
                alt="Why choose us team"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

          </div>

          {/* Stats cards */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            {whyChooseUs.stats.map((stat) => (
              <div
                key={stat.id}
                className="group rounded-2xl p-4 sm:p-5 sm:pr-8 bg-white/[0.05] border border-white/15 backdrop-blur-md transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-7 hover:bg-white/[0.09] hover:border-[#f6cc66] hover:shadow-[0_12px_35px_rgba(246,204,102,0.18)] hover:-translate-y-0.5 cursor-pointer"
              >
                {/* Metric tag */}
                <div className="w-[125px] sm:w-[135px] shrink-0 rounded-xl bg-white/[0.12] border border-white/10 p-3 sm:p-3.5 flex flex-col items-center justify-center text-center group-hover:border-[#f6cc66]/50 group-hover:bg-[#f6cc66]/10 transition-colors duration-300">
                  <span className="text-white/80 text-xs font-semibold tracking-wide mb-0.5 group-hover:text-[#f6cc66] transition-colors duration-300">
                    {stat.label}
                  </span>
                  <span className="text-2xl sm:text-[28px] font-extrabold text-white leading-tight tracking-tight group-hover:text-[#f6cc66] transition-colors duration-300">
                    {stat.value}
                  </span>
                </div>

                {/* Metric description */}
                <p className="text-white/80 text-[13px] sm:text-[14px] leading-relaxed font-normal group-hover:text-white transition-colors duration-300">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}
