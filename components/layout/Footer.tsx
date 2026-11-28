"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { siteData } from "@/data";

const socialIconsMap: Record<string, React.ReactNode> = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.37 9.74V9.93H5.09v8.57h2.74z" />
    </svg>
  ),
  Twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
};

export default function Footer() {
  const { footer } = siteData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#111915] text-white font-sans overflow-hidden select-none">
      {/* Background gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0f4c3a]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#f6cc66]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

          {/* Brand info */}
          <div className="lg:col-span-4 flex flex-col items-start pr-0 lg:pr-6">
            {/* Brand logo */}
            <Link href="/" className="mb-6 inline-block">
              <div className="relative h-16 sm:h-20 w-[200px] sm:w-[245px]">
                <Image
                  src={footer.logo.src}
                  alt={footer.logo.alt}
                  fill
                  sizes="210px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            {/* Philosophy text */}
            <p className="text-[#a0b0a8] text-[13.5px] sm:text-[14.5px] leading-relaxed mb-6 font-normal">
              {footer.philosophy}
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2.5">
              {footer.socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="w-10 h-10 rounded-xl bg-white/[0.07] hover:bg-[#f6cc66] border border-white/10 hover:border-[#f6cc66] text-[#c9d4cf] hover:text-[#0f4c3a] flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 shadow-sm"
                >
                  {socialIconsMap[item.name] || (
                    <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f6cc66]" />
              <h3 className="text-white text-base sm:text-[17px] font-bold tracking-tight">
                {footer.quicklinksTitle || "Quicklinks"}
              </h3>
            </div>
            <ul className="flex flex-col gap-3.5">
              {footer.quicklinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[#96a6a0] hover:text-[#f6cc66] text-[13.5px] sm:text-[14px] font-medium transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#96a6a0] group-hover:text-[#f6cc66] transition-colors" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service links */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f6cc66]" />
              <h3 className="text-white text-base sm:text-[17px] font-bold tracking-tight">
                {footer.servicesTitle || "Our Services"}
              </h3>
            </div>
            <ul className="flex flex-col gap-3.5">
              {footer.services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="group inline-flex items-center gap-2 text-[#96a6a0] hover:text-[#f6cc66] text-[13.5px] sm:text-[14px] font-medium transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#96a6a0] group-hover:text-[#f6cc66] transition-colors" />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f6cc66]" />
              <h3 className="text-white text-base sm:text-[17px] font-bold tracking-tight">
                {footer.contactTitle || "Contact Info"}
              </h3>
            </div>

            <div className="flex flex-col gap-5 text-[13.5px] sm:text-[14px]">
              {/* Phone info */}
              <div className="flex flex-col gap-1">
                <span className="text-[#f6cc66] text-xs font-semibold tracking-wide">
                  {footer.contactInfo.inquiryLabel || "Inquiry"}
                </span>
                <a
                  href={footer.contactInfo.phoneHref}
                  className="text-white hover:text-[#f6cc66] transition-colors font-semibold text-[15px]"
                >
                  {footer.contactInfo.phone}
                </a>
              </div>

              {/* Email info */}
              <div className="flex flex-col gap-1">
                <span className="text-[#f6cc66] text-xs font-semibold tracking-wide">
                  {footer.contactInfo.emailLabel || "Email info"}
                </span>
                <a
                  href={footer.contactInfo.emailHref}
                  className="text-white hover:text-[#f6cc66] transition-colors font-medium"
                >
                  {footer.contactInfo.email}
                </a>
              </div>

              {/* Location info */}
              <div className="flex flex-col gap-1">
                <span className="text-[#f6cc66] text-xs font-semibold tracking-wide">
                  {footer.contactInfo.locationLabel || "Location info"}
                </span>
                <p className="text-white font-medium leading-relaxed">
                  {footer.contactInfo.address}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Copyright bar */}
      <div className="relative border-t border-white/[0.08] py-6 px-4">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center relative">
          <p className="text-center text-xs sm:text-[13.5px] text-gray-400 font-normal">
            {typeof footer.copyrightText === "string" && footer.copyrightText.includes("Lestow") ? (
              <>
                {footer.copyrightText.replace(/Powered by Lestow\.?/i, "Powered by ")}
                <a
                  href="https://lestow.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-[#f6cc66] transition-colors underline-offset-2 hover:underline"
                >
                  Lestow
                </a>
                .
              </>
            ) : (
              footer.copyrightText
            )}
          </p>

          {/* Scroll top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="absolute right-0 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0f4c3a] hover:bg-[#15604a] text-white flex items-center justify-center shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 stroke-[2.4]" />
          </button>
        </div>
      </div>

    </footer>
  );
}
