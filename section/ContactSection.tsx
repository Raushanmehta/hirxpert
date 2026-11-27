"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { siteData } from "@/data";

export default function ContactSection() {
    const { contact } = siteData;
    const [formData, setFormData] = useState({
        firstName: "",
        email: "",
        phone: "",
        serviceName: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Thank you! Your message has been sent successfully.");
        setFormData({
            firstName: "",
            email: "",
            phone: "",
            serviceName: "",
            message: "",
        });
    };

    const getIcon = (type: string) => {
        switch (type) {
            case "location":
                return <MapPin className="w-5 h-5" />;
            case "phone":
                return <Phone className="w-5 h-5" />;
            case "email":
                return <Mail className="w-5 h-5" />;
            default:
                return <MapPin className="w-5 h-5" />;
        }
    };

    return (
        <section id="contact" className="w-full bg-white font-sans py-10 sm:py-16 lg:py-20 select-none overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

                    {/* Left Column: Heading + Subtitle + 3 Info Rows (50%) */}
                    <div className="flex flex-col justify-center">

                        {/* Pill Badge: CONTACT US */}
                        <div className="inline-flex items-center gap-2 bg-[#0f4c3a]/10 text-[#0f4c3a] px-3.5 py-1.5 rounded-full w-fit mb-3.5">
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-3.5 h-3.5 text-[#0f4c3a]"
                            >
                                <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z" />
                            </svg>
                            <span className="text-[12px] sm:text-[15px] font-bold tracking-[0.16em] uppercase text-[#0f4c3a]">
                                {contact.badge}
                            </span>
                        </div>

                        {/* Main Headline */}
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#111915] leading-[1.12] tracking-tight mb-4">
                            {contact.titleLine1} <br />
                            <span className="text-[#0f4c3a]">{contact.titleLine2}</span>
                        </h2>

                        {/* Description */}
                        <p className="text-[#607067] text-[13.5px] sm:text-[15px] leading-relaxed font-normal mb-8 max-w-lg">
                            {contact.description}
                        </p>

                        {/* 3 Contact Info Rows */}
                        <div className="flex flex-col gap-6">
                            {contact.info.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-2xl bg-[#0f4c3a]/10 text-[#0f4c3a] flex items-center justify-center shrink-0 group-hover:bg-[#0f4c3a] group-hover:text-white transition-all duration-200 shadow-sm">
                                        {getIcon(item.type)}
                                    </div>
                                    <div className="h-9 w-[2px] bg-[#0f4c3a]/30 shrink-0" />
                                    <div className="flex flex-col">
                                        <span className="text-xs font-semibold text-[#708077] tracking-wide">
                                            {item.label}
                                        </span>
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                className="text-sm sm:text-[15px] font-bold text-[#111915] hover:text-[#0f4c3a] transition-colors"
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-sm sm:text-[15px] font-bold text-[#111915]">
                                                {item.value}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* Right Column: Rounded Form Card Container (50%) */}
                    <div className="w-full flex justify-center lg:justify-end">
                        <div className="w-full bg-[#f2f5f3] rounded-[28px] sm:rounded-[34px] p-6 sm:p-8 lg:p-9 border border-black/[0.04] shadow-[0_12px_45px_rgba(0,0,0,0.03)]">
                            <form onSubmit={handleSubmit} className="flex flex-col gap-5 sm:gap-6">

                                {/* Row 1: First Name & Email Address */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="flex flex-col">
                                        <label className="text-xs sm:text-[13px] font-bold text-[#111915] tracking-tight mb-2">
                                            First Name<span className="text-[#0f4c3a]">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="First Name"
                                            value={formData.firstName}
                                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                            className="w-full bg-white rounded-xl px-4 py-3.5 text-sm text-[#111915] placeholder-gray-400 border border-black/[0.08] focus:outline-none focus:border-[#0f4c3a] focus:ring-1 focus:ring-[#0f4c3a] transition-all shadow-sm"
                                        />
                                    </div>

                                    <div className="flex flex-col">
                                        <label className="text-xs sm:text-[13px] font-bold text-[#111915] tracking-tight mb-2">
                                            Email Address<span className="text-[#0f4c3a]">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="Email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-white rounded-xl px-4 py-3.5 text-sm text-[#111915] placeholder-gray-400 border border-black/[0.08] focus:outline-none focus:border-[#0f4c3a] focus:ring-1 focus:ring-[#0f4c3a] transition-all shadow-sm"
                                        />
                                    </div>
                                </div>

                                {/* Row 2: Phone Number & Service Name */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="flex flex-col">
                                        <label className="text-xs sm:text-[13px] font-bold text-[#111915] tracking-tight mb-2">
                                            Phone Number<span className="text-[#0f4c3a]">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            placeholder="Phone Number"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full bg-white rounded-xl px-4 py-3.5 text-sm text-[#111915] placeholder-gray-400 border border-black/[0.08] focus:outline-none focus:border-[#0f4c3a] focus:ring-1 focus:ring-[#0f4c3a] transition-all shadow-sm"
                                        />
                                    </div>

                                    <div className="flex flex-col">
                                        <label className="text-xs sm:text-[13px] font-bold text-[#111915] tracking-tight mb-2">
                                            Service Name<span className="text-[#0f4c3a]">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Service Type"
                                            value={formData.serviceName}
                                            onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                                            className="w-full bg-white rounded-xl px-4 py-3.5 text-sm text-[#111915] placeholder-gray-400 border border-black/[0.08] focus:outline-none focus:border-[#0f4c3a] focus:ring-1 focus:ring-[#0f4c3a] transition-all shadow-sm"
                                        />
                                    </div>
                                </div>

                                {/* Row 3: Message Textarea */}
                                <div className="flex flex-col">
                                    <label className="text-xs sm:text-[13px] font-bold text-[#111915] tracking-tight mb-2">
                                        Message<span className="text-[#0f4c3a]">*</span>
                                    </label>
                                    <textarea
                                        rows={4}
                                        required
                                        placeholder="Type your message..."
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-white rounded-xl px-4 py-3.5 text-sm text-[#111915] placeholder-gray-400 border border-black/[0.08] focus:outline-none focus:border-[#0f4c3a] focus:ring-1 focus:ring-[#0f4c3a] transition-all shadow-sm resize-none"
                                    />
                                </div>

                                {/* Submit SEND Button */}
                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-3 bg-[#0f4c3a] hover:bg-[#15604a] active:scale-95 text-white text-xs sm:text-sm font-bold tracking-[0.14em] uppercase py-3.5 px-8 rounded-xl transition-all duration-200 shadow-md cursor-pointer self-start mt-1"
                                >
                                    <span>SEND</span>
                                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.6]" />
                                    </div>
                                </button>

                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
