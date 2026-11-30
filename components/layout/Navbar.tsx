"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteData } from "@/data";

export default function Navbar() {
  const { navbar } = siteData;
  const navLinks = navbar.navLinks;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    // List of all sections in page order
    const sectionIds = [
      ...navLinks.map((item: { href: string }) => item.href.replace("#", "")),
      "contact",
    ].filter(Boolean);

    const handleScroll = () => {
      // 1. Header shadow on scroll
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // 2. Check if bottom of page is reached (activate contact)
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (isAtBottom) {
        setActiveSection("contact");
        return;
      }

      // 3. Viewport scroll spy detection
      const triggerLine = window.innerHeight * 0.35;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= triggerLine && rect.bottom > 0) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navLinks]);

  const isActive = (href: string) => {
    const id = href.replace("#", "");
    return activeSection === id;
  };

  const isContactActive = activeSection === "contact";

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 bg-white border-b border-black/[0.06] ${
        scrolled ? "shadow-md py-1" : "shadow-sm py-2"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[65px] sm:h-[65px] flex items-center justify-between">

        {/* Brand logo */}
        <Link href="/" onClick={() => setActiveSection("home")} className="flex items-center shrink-0">
          <div className="relative h-16 sm:h-20 w-[190px] sm:w-[235px]">
            <Image
              src={navbar.logo.src}
              alt={navbar.logo.alt}
              fill
              priority
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Desktop Nav links with Active Section indicator */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((item: { label: string; href: string }) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActiveSection(item.href.replace("#", ""))}
                className={`relative text-[13.5px] xl:text-[14px] font-bold tracking-[0.06em] py-2 uppercase font-sans transition-colors duration-200 ${
                  active
                    ? "text-[#0f4c3a]"
                    : "text-[#556961] hover:text-[#0f4c3a]"
                }`}
              >
                {item.label}
                {/* Active Indicator Underline */}
                <span
                  className={`absolute bottom-0 left-0 h-[2.5px] bg-[#0f4c3a] transition-all duration-300 rounded-full ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Contact CTA with active indicator */}
          <Link
            href={navbar.cta.href}
            onClick={() => setActiveSection("contact")}
            className={`hidden sm:inline-flex items-center gap-2 text-[#1a231e] text-[13.5px] font-bold tracking-[0.05em] px-6 py-3.5 rounded-lg transition-all duration-200 shadow-sm font-sans ${
              isContactActive
                ? "bg-[#e5b84c] ring-2 ring-[#0f4c3a]/25 shadow-md"
                : "bg-[#f6cc66] hover:bg-[#f3c24d] active:scale-95"
            }`}
          >
            <span>{navbar.cta.label}</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 text-[#0f4c3a] hover:bg-black/5 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile drawer with active highlight */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-lg border-t border-black/[0.08] px-6 py-5 flex flex-col gap-3 shadow-xl animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((item: { label: string; href: string }) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  setActiveSection(item.href.replace("#", ""));
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between text-sm font-bold tracking-wide py-2.5 px-3 rounded-lg transition-colors ${
                  active
                    ? "bg-[#0f4c3a]/10 text-[#0f4c3a]"
                    : "text-[#556961] hover:bg-black/5 hover:text-[#0f4c3a]"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}

          <Link
            href={navbar.cta.href}
            onClick={() => {
              setActiveSection("contact");
              setMobileMenuOpen(false);
            }}
            className={`w-full flex items-center justify-center gap-2 text-[#1a231e] font-bold text-sm tracking-wide py-3.5 rounded-lg shadow-sm mt-2 transition-colors ${
              isContactActive ? "bg-[#e5b84c]" : "bg-[#f6cc66]"
            }`}
          >
            <span>{navbar.cta.label}</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
          </Link>
        </div>
      )}
    </header>
  );
}
