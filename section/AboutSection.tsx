"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/data";

export default function AboutSection() {
    const { about } = siteData;

    return (
        <section id="about" className="w-full bg-white font-sans py-10 sm:py-16 lg:py-20 select-none overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">

                {/* Header Row: Subtitle + Large Heading on Left, CONTACT US Button on Right */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 sm:mb-8">
                    <div className="max-w-3xl">
                        {/* Top Subtitle with Tie Icon */}
                        <div className="inline-flex items-center gap-2 mb-3.5">
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-4 h-4 text-[#0f4c3a]"
                            >
                                <path d="M12 2L9 7h6l-3-5zm-1 6l-2 14h6l-2-14h-2z" />
                            </svg>
                            <span className="text-[12px] sm:text-[15px] font-bold tracking-[0.16em] uppercase text-[#0f4c3a]">
                                {about.badge}
                            </span>
                        </div>

                        {/* Main Headline */}
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#111915] leading-[1.12] tracking-tight">
                            {about.title}
                        </h2>
                    </div>

                    {/* CONTACT US CTA Button on Right */}
                    <div className="shrink-0">
                        <Link
                            href={about.cta.href}
                            className="inline-flex items-center gap-2 bg-[#f6cc66] hover:bg-[#f3c24d] active:scale-95 text-[#1a231e] text-[13px] font-bold tracking-[0.06em] uppercase px-7 py-4 rounded-lg transition-all duration-200 shadow-sm"
                        >
                            <span>{about.cta.label}</span>
                            <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
                        </Link>
                    </div>
                </div>

                {/* 2-Column Content: Left 3 Numbered Steps, Right Rounded Image Banner with Quote */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

                    {/* Left Column: Numbered Feature List (lg:col-span-6) */}
                    <div className="lg:col-span-6 flex flex-col divide-y divide-gray-100">
                        {about.features.map((item, index) => (
                            <div
                                key={item.number}
                                className={`flex items-start gap-5 sm:gap-6 ${index === 0 ? "pb-7 sm:pb-8" : index === 1 ? "py-7 sm:py-8" : "pt-7 sm:pt-8"
                                    }`}
                            >
                                {/* Number Circle Badge (01, 02, 03 in Dark Teal) */}
                                <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#0f4c3a] text-white flex items-center justify-center font-bold text-base sm:text-lg shrink-0 shadow-sm mt-0.5">
                                    {item.number}
                                </div>

                                {/* Text Content */}
                                <div className="flex flex-col">
                                    <h3 className="text-lg sm:text-[21px] font-bold text-[#111915] tracking-tight mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-[#607067] text-[13.5px] sm:text-[15px] leading-relaxed font-normal max-w-lg">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Column: Rounded Team Image with Glass Quote Overlay (lg:col-span-6) */}
                    <div className="lg:col-span-6 relative">
                        <div className="relative w-full aspect-[16/11] rounded-[36px] overflow-hidden shadow-[0_16px_50px_rgba(0,0,0,0.08)] bg-gray-100 border border-black/[0.04]">
                            <Image
                                src={about.teamImage}
                                alt={about.title}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover object-center"
                            />

                            {/* Bottom Frosted Glass Quote Bar */}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/60 to-transparent p-5 sm:p-7 backdrop-blur-[2px]">
                                <p className="text-white text-xs sm:text-[13.5px] leading-relaxed font-medium italic text-right max-w-md ml-auto">
                                    “{about.quote}”
                                    <span className="not-italic font-bold block sm:inline sm:ml-1 text-[#f6cc66]">
                                        — {about.quoteAuthor}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
