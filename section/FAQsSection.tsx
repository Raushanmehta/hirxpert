"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { siteData } from "@/data";

export default function FAQsSection() {
    const [openId, setOpenId] = useState<number | null>(1);
    const { faqs } = siteData;

    const toggleFaq = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section id="faqs" className="w-full bg-[#fbfcfb] font-sans py-10 sm:py-16 lg:py-20 select-none overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">

                {/* Header Section */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 sm:mb-8">
                    <div className="max-w-3xl">
                        {/* Subtitle with Teal Tie Icon */}
                        <div className="inline-flex items-center gap-2 mb-3.5">
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-4 h-4 text-[#0f4c3a]"
                            >
                                <path d="M12 2L9 7h6l-3-5zm-1 6l-2 14h6l-2-14h-2z" />
                            </svg>
                            <span className="text-[12px] sm:text-[15px] font-bold tracking-[0.16em] uppercase text-[#0f4c3a]">
                                COMMON QUESTIONS
                            </span>
                        </div>

                        {/* Main Headline */}
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#111915] leading-[1.12] tracking-tight">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    {/* Right CTA Prompt */}
                    <div className="shrink-0">
                        <Link
                            href="#contact"
                            className="inline-flex items-center gap-2 bg-[#f6cc66] hover:bg-[#f3c24d] active:scale-95 text-[#1a231e] text-[13px] font-bold tracking-[0.06em] uppercase px-7 py-4 rounded-lg transition-all duration-200 shadow-sm"
                        >
                            <span>HAVE QUESTIONS? TALK TO US</span>
                            <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
                        </Link>
                    </div>
                </div>

                {/* 2-Column Accordion Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">

                    {/* Column 1: Left FAQs */}
                    <div className="flex flex-col gap-4">
                        {faqs.items.slice(0, 3).map((item) => {
                            const isOpen = openId === item.id;

                            return (
                                <div
                                    key={item.id}
                                    className={`rounded-2xl transition-all duration-300 border ${isOpen
                                        ? "bg-white border-[#0f4c3a]/25 shadow-[0_8px_30px_rgba(15,76,58,0.06)]"
                                        : "bg-white/70 border-black/[0.05] hover:border-black/15 hover:bg-white"
                                        }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFaq(item.id)}
                                        className="w-full p-6 sm:p-7 flex items-center justify-between gap-4 text-left cursor-pointer"
                                    >
                                        <span className={`text-base sm:text-[17px] font-bold tracking-tight transition-colors ${isOpen ? "text-[#0f4c3a]" : "text-[#111915]"
                                            }`}>
                                            {item.question}
                                        </span>
                                        <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen
                                            ? "bg-[#0f4c3a] text-white"
                                            : "bg-[#f4f7f5] text-[#0f4c3a]"
                                            }`}>
                                            {isOpen ? (
                                                <Minus className="w-4 h-4 stroke-[2.5]" />
                                            ) : (
                                                <Plus className="w-4 h-4 stroke-[2.5]" />
                                            )}
                                        </div>
                                    </button>

                                    {/* Accordion Answer Content */}
                                    {isOpen && (
                                        <div className="px-6 sm:px-7 pb-6 sm:pb-7 text-[#607067] text-[14px] sm:text-[15px] leading-relaxed font-normal border-t border-gray-100 pt-4 animate-in fade-in duration-200">
                                            {item.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Column 2: Right FAQs */}
                    <div className="flex flex-col gap-4">
                        {faqs.items.slice(3, 6).map((item) => {
                            const isOpen = openId === item.id;

                            return (
                                <div
                                    key={item.id}
                                    className={`rounded-2xl transition-all duration-300 border ${isOpen
                                        ? "bg-white border-[#0f4c3a]/25 shadow-[0_8px_30px_rgba(15,76,58,0.06)]"
                                        : "bg-white/70 border-black/[0.05] hover:border-black/15 hover:bg-white"
                                        }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFaq(item.id)}
                                        className="w-full p-6 sm:p-7 flex items-center justify-between gap-4 text-left cursor-pointer"
                                    >
                                        <span className={`text-base sm:text-[17px] font-bold tracking-tight transition-colors ${isOpen ? "text-[#0f4c3a]" : "text-[#111915]"
                                            }`}>
                                            {item.question}
                                        </span>
                                        <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen
                                            ? "bg-[#0f4c3a] text-white"
                                            : "bg-[#f4f7f5] text-[#0f4c3a]"
                                            }`}>
                                            {isOpen ? (
                                                <Minus className="w-4 h-4 stroke-[2.5]" />
                                            ) : (
                                                <Plus className="w-4 h-4 stroke-[2.5]" />
                                            )}
                                        </div>
                                    </button>

                                    {/* Accordion Answer Content */}
                                    {isOpen && (
                                        <div className="px-6 sm:px-7 pb-6 sm:pb-7 text-[#607067] text-[14px] sm:text-[15px] leading-relaxed font-normal border-t border-gray-100 pt-4 animate-in fade-in duration-200">
                                            {item.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                </div>



            </div>
        </section>
    );
}
