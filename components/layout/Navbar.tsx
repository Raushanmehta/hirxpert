"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface NavItem {
  name: string;
  href: string;
}

const navLinks: NavItem[] = [
  {
    name: "HOME",
    href: "#home",
  },
  {
    name: "ABOUT",
    href: "#about",
  },
  {
    name: "SERVICES",
    href: "#services",
  },
  {
    name: "WHY CHOOSE US",
    href: "#why-choose-us",
  },
  {
    name: "TESTIMONIALS",
    href: "#testimonials",
  },
  {
    name: "FAQS",
    href: "#faqs",
  },
];

export default function Navbar() {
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
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-black/[0.06] py-1"
          : "bg-transparent border-b border-transparent py-2"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[70px] sm:h-[76px] flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <div className="relative h-12 sm:h-14 w-[160px] sm:w-[195px]">
            <Image
              src="/logo/logo.png"
              alt="HIRXPERT - Human Resource"
              fill
              priority
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[13.5px] xl:text-[14px] font-bold tracking-[0.06em] text-[#0f4c3a] hover:text-[#0b382b] transition-colors py-2 uppercase font-sans relative after:content-[''] after:absolute after:bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#0f4c3a] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right: CONTACT Button + Mobile Menu Toggle */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* CTA Button: CONTACT */}
          <Link
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 bg-[#f6cc66] hover:bg-[#f3c24d] active:scale-95 text-[#1a231e] text-[13.5px] font-bold tracking-[0.05em] px-6 py-3.5 rounded-lg transition-all duration-200 shadow-sm font-sans"
          >
            <span>CONTACT</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
          </Link>

          {/* Mobile Hamburger Menu Toggle */}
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

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-lg border-t border-black/[0.08] px-6 py-5 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-sm font-bold tracking-wide text-[#0f4c3a] py-2 border-b border-black/[0.04]"
            >
              <span>{item.name}</span>
            </Link>
          ))}

          <Link
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 bg-[#f6cc66] hover:bg-[#f3c24d] text-[#1a231e] text-xs font-bold tracking-wider px-5 py-3.5 rounded-lg transition-all shadow-sm"
          >
            <span>CONTACT</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
          </Link>
        </div>
      )}
    </header>
  );
}
