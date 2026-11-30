"use client";

import React, { useState, useEffect } from "react";
import ServiceCard from "@/components/cards/ServiceCard";
import { servicesData, siteData } from "@/data";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    type CarouselApi,
} from "@/components/ui/carousel";

export default function ServiceSection() {
    const { services } = siteData;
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
        <section id="services" className="w-full bg-[#f8faf8] font-sans py-10 sm:py-16 lg:py-20 select-none overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">

                {/* Service header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-6 sm:mb-8">

                    {/* Subtitle */}
                    <div className="inline-flex items-center gap-2 ">
                        <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-4 h-4 text-[#0f4c3a]"
                        >
                            <path d="M12 2L9 7h6l-3-5zm-1 6l-2 14h6l-2-14h-2z" />
                        </svg>
                        <span className="text-[12px] sm:text-[15px] font-bold tracking-[0.16em] uppercase text-[#0f4c3a]">
                            {services.badge}
                        </span>
                    </div>

                    {/* Main headline */}
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#111915] leading-[1.12] tracking-tight mb-3">
                        {services.title}
                    </h2>

                    {/* Description */}
                    <p className="text-[#607067] text-[13.5px] sm:text-[15px] font-normal leading-relaxed">
                        {services.description}
                    </p>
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
                        <CarouselContent className="-ml-6 items-stretch">
                            {servicesData.map((item) => (
                                <CarouselItem
                                    key={item.id}
                                    className="pl-6 basis-full md:basis-1/2 lg:basis-1/3 flex flex-col"
                                >
                                    <ServiceCard
                                        category={item.category}
                                        title={item.title}
                                        description={item.description}
                                        image={item.image}
                                        icon={item.icon}
                                    />
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </div>

                {/* Pagination dots */}
                <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
                    {Array.from({ length: count || servicesData.length }).map((_, index) => (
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
