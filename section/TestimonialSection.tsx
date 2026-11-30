"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import TestimonialCard from "@/components/cards/TestimonialCard";
import { testimonialsData, siteData } from "@/data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

export default function TestimonialSection() {
  const { testimonials } = siteData;
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  // Auto-slide interval with pause on hover
  useEffect(() => {
    if (!api || isHovered) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 1000);

    return () => clearInterval(interval);
  }, [api, isHovered]);

  return (
    <section id="testimonials" className="relative w-full bg-[#fbfcfb] font-sans py-10 sm:py-16 lg:py-20 select-none overflow-hidden">

      {/* Quote watermark */}
      <div className="absolute top-6 right-8 sm:right-16 lg:right-24 pointer-events-none opacity-[0.06] z-0 select-none">
        <svg
          width="260"
          height="200"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0f4c3a"
          strokeWidth="1.2"
          className="w-48 sm:w-64 h-auto"
        >
          <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h4c0 4-2 6-5 6v2zm13 0c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h4c0 4-2 6-5 6v2z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="flex flex-col mb-6 sm:mb-8 max-w-2xl">
          {/* Subtitle */}
          <div className="inline-flex items-center gap-2 mb-3.5">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 text-[#0f4c3a]"
            >
              <path d="M12 2L9 7h6l-3-5zm-1 6l-2 14h6l-2-14h-2z" />
            </svg>
            <span className="text-[12px] sm:text-[15px] font-bold tracking-[0.16em] uppercase text-[#0f4c3a]">
              {testimonials.badge}
            </span>
          </div>

          {/* Main headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#111915] leading-[1.12] tracking-tight">
            {testimonials.title}
          </h2>
        </div>

        {/* Carousel with auto-slide and pause-on-hover */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-6">
              {testimonialsData.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="pl-6 basis-full lg:basis-1/2"
                >
                  <TestimonialCard
                    rating={item.rating}
                    content={item.content}
                    author={item.author}
                    role={item.role}
                    avatar={item.avatar}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
          {Array.from({ length: count || testimonialsData.length }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${current === index ? "w-7 bg-[#0f4c3a]" : "w-2.5 bg-[#0f4c3a]/25 hover:bg-[#0f4c3a]/50"
                }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
