import React from "react";
import Image from "next/image";

export interface TestimonialCardProps {
  id?: number | string;
  rating?: number;
  content: string;
  author: string;
  role: string;
  avatar: string;
}

export default function TestimonialCard({
  content,
  author,
  role,
  avatar,
}: TestimonialCardProps) {
  return (
    <div className="flex flex-col">
      {/* White Review Card */}
      <div className="relative bg-white rounded-[26px] p-7 sm:p-9 shadow-[0_4px_35px_rgba(0,0,0,0.03)] border border-black/[0.04] mb-6">
        {/* Review Body */}
        <p className="text-[#55635b] text-[14.5px] sm:text-[15.5px] leading-[1.7] font-normal">
          {content}
        </p>
      </div>

      {/* Author Profile Under Card */}
      <div className="flex items-center gap-4 pl-3">
        {/* Circular Profile Avatar */}
        <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0 bg-gray-100">
          <Image
            src={avatar}
            alt={author}
            fill
            className="object-cover object-top"
            sizes="56px"
          />
        </div>

        {/* Name & Role */}
        <div className="flex flex-col justify-center">
          <h4 className="text-base sm:text-lg font-bold text-[#0f4c3a] tracking-tight leading-tight">
            {author}
          </h4>
          <span className="text-xs text-[#708077] font-semibold mt-0.5">
            {role}
          </span>
        </div>
      </div>
    </div>
  );
}
