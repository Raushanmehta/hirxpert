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

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 bg-white border-b border-black/[0.06] ${scrolled ? "shadow-md py-1" : "shadow-sm py-2"
        }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[65px] sm:h-[65px] flex items-center justify-between">

        {/* Brand logo */}
        <Link href="/" className="flex items-center shrink-0">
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

        {/* Nav links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[13.5px] xl:text-[14px] font-bold tracking-[0.06em] text-[#0f4c3a] hover:text-[#0b382b] transition-colors py-2 uppercase font-sans relative after:content-[''] after:absolute after:bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#0f4c3a] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Contact CTA */}
          <Link
            href={navbar.cta.href}
            className="hidden sm:inline-flex items-center gap-2 bg-[#f6cc66] hover:bg-[#f3c24d] active:scale-95 text-[#1a231e] text-[13.5px] font-bold tracking-[0.05em] px-6 py-3.5 rounded-lg transition-all duration-200 shadow-sm font-sans"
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

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-lg border-t border-black/[0.08] px-6 py-5 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-sm font-bold tracking-wide text-[#0f4c3a] py-2 border-b border-black/[0.04]"
            >
              <span>{item.label}</span>
            </Link>
          ))}

          <Link
            href={navbar.cta.href}
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 bg-[#f6cc66] hover:bg-[#f3c24d] text-[#1a231e] text-xs font-bold tracking-wider px-5 py-3.5 rounded-lg transition-all shadow-sm"
          >
            <span>{navbar.cta.label}</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
          </Link>
        </div>
      )}
    </header>
  );
}
