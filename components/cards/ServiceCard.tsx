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
    <div className="h-full bg-white rounded-[26px] p-2 sm:p-2 flex flex-col border border-black/[0.04] shadow-[0_4px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_45px_rgba(0,0,0,0.08)] transition-all duration-300 group ">
      {/* Card top */}
      <div className="relative w-full aspect-[16/10.5] rounded-[20px] overflow-hidden mb-6 bg-gray-100 shrink-0">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 "
        />

        {/* Icon badge */}
        <div className="absolute -bottom-1 -right-1 w-13 h-13 sm:w-18 sm:h-18 rounded-full bg-[#0f4c3a] text-white flex items-center justify-center border-[3.5px] border-white shadow-md z-10 transition-transform duration-300 ">
          <Icon className="w-9 h-9 stroke-[1.8]" />
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 px-3 pb-3">
        {/* Category tag */}
        <span className="text-xs font-semibold text-[#0f4c3a] tracking-wide mb-2.5">
          {category}
        </span>

        {/* Service title */}
        <h3 className="text-lg sm:text-[21px] font-bold text-[#111915] leading-[1.28] tracking-tight mb-2 group-hover:text-[#0f4c3a] transition-colors line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[#607067] text-[13.5px] sm:text-[15px] leading-relaxed font-normal line-clamp-3 mt-auto">
          {description}
        </p>
      </div>
    </div>
  );
}
