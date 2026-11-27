"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { siteData } from "@/data";

export default function WhyChooseUsSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const { whyChooseUs } = siteData;

  return (
    <section id="why-choose-us" className="relative w-full font-sans select-none overflow-hidden min-h-[580px] lg:min-h-[640px] flex items-center bg-[#0d3f32]">

      {/* Background Hero Photo (Woman speaking on left, colleague working on right) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/why-choose-us-bg.png"
          alt="Why Choose Us"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter contrast-[105%]"
        />

        {/* Deep Emerald / Teal Color Tone Layer matching reference image */}
        <div className="absolute inset-0 bg-[#0c4335]/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#072c23]/90 via-[#0c4335]/75 to-[#072c23]/90" />
      </div>

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Heading + Video Play Card (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              {/* Subtitle with Tie Icon */}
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

              {/* Main Headline */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.12] tracking-tight mb-8 sm:mb-10">
                {whyChooseUs.title}
              </h2>
            </div>

            {/* Video Play Card with Translucent Rounded Glass Box */}
            <div className="relative w-[190px] sm:w-[210px] aspect-[4/4.8] rounded-3xl bg-white/[0.08] backdrop-blur-md border border-white/20 p-5 flex flex-col items-center justify-center text-center shadow-[0_12px_40px_rgba(0,0,0,0.15)] mt-auto">

              {/* Circular Yellow Play Button */}
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label="Play video"
                className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#f6cc66] hover:bg-[#f3c24d] active:scale-95 text-[#111915] flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer mb-3 group"
              >
                <Play className="w-6 h-6 fill-current ml-1 text-[#111915] transition-transform duration-200 group-hover:scale-110" />
              </button>

              {/* Card Label */}
              <span className="text-white text-xs sm:text-[13px] font-bold leading-snug tracking-tight">
                {whyChooseUs.videoPrompt}
              </span>
            </div>

          </div>

          {/* Right Column: 3 Glassmorphism Stats Cards (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            {whyChooseUs.stats.map((stat) => (
              <div
                key={stat.id}
                className={`rounded-2xl p-4 sm:p-5 sm:pr-8 backdrop-blur-md transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-7 ${stat.highlighted
                  ? "bg-white/[0.07] border border-[#f6cc66]/70 shadow-[0_8px_30px_rgba(246,204,102,0.1)]"
                  : "bg-white/[0.05] border border-white/15 hover:border-white/30"
                  }`}
              >
                {/* Number / Metric Tag Box on Left */}
                <div className="w-[125px] sm:w-[135px] shrink-0 rounded-xl bg-white/[0.12] border border-white/10 p-3 sm:p-3.5 flex flex-col items-center justify-center text-center">
                  <span className="text-white/80 text-xs font-semibold tracking-wide mb-0.5">
                    {stat.label}
                  </span>
                  <span className="text-2xl sm:text-[28px] font-extrabold text-white leading-tight tracking-tight">
                    {stat.value}
                  </span>
                </div>

                {/* Metric Description on Right */}
                <p className="text-white/80 text-[13px] sm:text-[14px] leading-relaxed font-normal">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Video Modal if Play Clicked */}
      {isPlaying && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setIsPlaying(false)}
        >
          <div
            className="relative w-full max-w-3xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Client Experience Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

    </section>
  );
}
