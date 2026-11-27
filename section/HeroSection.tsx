"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, Star, ArrowUpRight } from "lucide-react";
import { siteData } from "@/data";

export default function HeroSection() {
    const { hero } = siteData;

    return (
        <section id="home" className="relative w-full bg-[#f9faf9] font-sans overflow-hidden select-none min-h-screen flex items-center">

            {/* Full Screen Background Image (Man with glasses on right side) */}
            <div className="absolute inset-0 z-0 pointer-events-none w-full h-full">
                <Image
                    src={hero.bannerImage}
                    alt={`${hero.titleLine1} ${hero.titleLine2}`}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center lg:object-[80%_center]"
                />

                {/* Soft Left Side Gradient Overlay for crystal clear typography legibility */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#f9faf9] via-[#f9faf9]/90 to-transparent w-full sm:w-[75%] lg:w-[58%]" />
            </div>

            {/* Main Content Container with safe top clearance for transparent sticky navbar */}
            <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-12 pt-24 sm:pt-28 pb-12 sm:pb-16 lg:py-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                    {/* Left Column: Heading, Subtitle, Description, CTA (lg:col-span-7) */}
                    <div className="lg:col-span-7 flex flex-col justify-center max-w-2xl">

                        {/* Top Subtitle with Tie Icon */}
                        <div className="inline-flex items-center gap-2.5 mb-6">
                            {/* Tie / Bowtie Icon in Teal Green */}
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-4 h-4 text-[#0f4c3a]"
                            >
                                <path d="M12 2L9 7h6l-3-5zm-1 6l-2 14h6l-2-14h-2z" />
                            </svg>
                            <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.16em] uppercase text-[#0f4c3a]">
                                {hero.badge}
                            </span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold text-[#111915] leading-[1.08] tracking-tight mb-6">
                            {hero.titleLine1} <br />
                            {hero.titleLine2}
                        </h1>

                        {/* Sub-description paragraph */}
                        <p className="text-[#55635b] text-sm sm:text-base md:text-[17px] leading-relaxed max-w-lg mb-8 font-normal">
                            {hero.description}
                        </p>

                        {/* LEARN MORE Button */}
                        <div className="mb-14 sm:mb-16">
                            <Link
                                href={hero.cta.href}
                                className="inline-flex items-center justify-center bg-[#242b27] hover:bg-[#111915] active:scale-95 text-white text-[13px] sm:text-[14px] font-bold tracking-[0.12em] uppercase px-8 py-4 transition-all duration-200 shadow-md"
                            >
                                {hero.cta.label}
                            </Link>
                        </div>

                        {/* Bottom Row: Down Arrow + Phone Number */}
                        <div className="flex items-center gap-4 pt-2">
                            <div className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center text-[#111915]">
                                <ArrowDown className="w-3.5 h-3.5" />
                            </div>
                            <a
                                href={hero.phoneHref}
                                className="text-lg sm:text-[21px] font-bold text-[#111915] tracking-tight hover:text-[#0f4c3a] transition-colors"
                            >
                                {hero.phone}
                            </a>
                        </div>

                    </div>

                    {/* Right Column: Floating Badges (lg:col-span-5) */}
                    <div className="lg:col-span-5 relative h-full min-h-[300px] sm:min-h-[420px] pointer-events-none">

                        {/* Top Right Floating Card: "Find jobs in global" with 3 Teal Stars */}
                        <div className="absolute top-2 sm:top-6 right-2 sm:right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-[0_12px_35px_rgba(0,0,0,0.08)] border border-black/[0.04] flex flex-col items-center pointer-events-auto">
                            <div className="flex items-center gap-1 mb-2 text-[#0f4c3a]">
                                {[...Array(hero.cardTopBadge.rating)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-4 h-4 fill-current ${
                                            i === 1 ? "w-5 h-5 -mt-1" : ""
                                        }`}
                                    />
                                ))}
                            </div>
                            <span className="text-xs sm:text-[13px] font-bold text-[#111915] tracking-tight">
                                {hero.cardTopBadge.text}
                            </span>
                        </div>

                        {/* Center Yellow Floating Circle: "300+ Vacancy Hiring" */}
                        <div className="absolute top-[64%] sm:top-[66%] lg:top-[68%] left-[20%] sm:left-[26%] lg:left-[28%] -translate-y-1/2 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#f6cc66] shadow-[0_16px_45px_rgba(246,204,102,0.5)] flex flex-col items-center justify-center text-center p-4 pointer-events-auto transform hover:scale-105 transition-transform duration-200">
                            <ArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 text-[#0f4c3a] stroke-[2.8] mb-1.5" />
                            <span className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#111915] leading-none mb-1.5 tracking-tight">
                                {hero.cardCenterBadge.number}
                            </span>
                            <span className="text-xs sm:text-[14px] font-extrabold text-[#2a382f] leading-tight">
                                {hero.cardCenterBadge.label}
                            </span>
                        </div>

                    </div>

                </div>
            </div>

        </section>
    );
}
