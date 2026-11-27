import React from "react";
import Image from "next/image";
import { LucideIcon } from "lucide-react";

export interface ServiceCardProps {
  id?: number | string;
  category: string;
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
}

export default function ServiceCard({
  category,
  title,
  description,
  image,
  icon: Icon,
}: ServiceCardProps) {
  return (
    <div className="bg-white rounded-[26px] p-2 sm:p-2 flex flex-col justify-between border border-black/[0.04] shadow-[0_4px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_45px_rgba(0,0,0,0.08)] transition-all duration-300 group hover:-translate-y-1">
      {/* Card Top: Rounded Image with Overlapping Floating Teal Icon */}
      <div className="relative w-full aspect-[16/10.5] rounded-[20px] overflow-hidden mb-6 bg-gray-100">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 "
        />

        {/* Circular Teal Icon Badge positioned at bottom-right corner of image */}
        <div className="absolute -bottom-1 -right-1 w-13 h-13 sm:w-18 sm:h-18 rounded-full bg-[#0f4c3a] text-white flex items-center justify-center border-[3.5px] border-white shadow-md z-10 transition-transform duration-300 ">
          <Icon className="w-9 h-9 stroke-[1.8]" />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 px-1 pb-2 px-3">
        {/* Category Tag */}
        <span className="text-xs font-semibold text-[#0f4c3a] tracking-wide mb-2.5">
          {category}
        </span>

        {/* Service Title */}
        <h3 className="text-lg sm:text-[21px] font-bold text-[#111915] leading-[1.28] tracking-tight mb-2 group-hover:text-[#0f4c3a] transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[#607067] text-[13.5px] sm:text-[15px] leading-relaxed font-normal mt-auto">
          {description}
        </p>
      </div>
    </div>
  );
}
