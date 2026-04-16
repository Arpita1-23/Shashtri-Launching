"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

interface PhoneMockupProps {
  imageSrc: string
  alt: string
  className?: string
  priority?: boolean
}

export function PhoneMockup({ imageSrc, alt, className, priority = false }: PhoneMockupProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Phone frame */}
      <div className="relative mx-auto w-[280px] md:w-[300px]">
        {/* Outer frame */}
        <div className="rounded-[3rem] bg-gradient-to-b from-[#2D2A26] to-[#1a1816] p-2 phone-shadow">
          {/* Inner bezel */}
          <div className="rounded-[2.5rem] bg-[#1a1816] p-1">
            {/* Screen */}
            <div className="relative overflow-hidden rounded-[2.25rem] bg-background">
              {/* Notch */}
              <div className="absolute left-1/2 top-0 z-10 h-7 w-32 -translate-x-1/2 rounded-b-2xl bg-[#1a1816]" />
              
              {/* Screen content */}
              <div className="relative aspect-[9/19.5] w-full overflow-hidden">
                <Image
                  src={imageSrc}
                  alt={alt}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 280px, 300px"
                  priority={priority}
                  loading={priority ? "eager" : "lazy"}
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Side buttons */}
        <div className="absolute -right-1 top-28 h-12 w-1 rounded-r-sm bg-[#2D2A26]" />
        <div className="absolute -left-1 top-20 h-8 w-1 rounded-l-sm bg-[#2D2A26]" />
        <div className="absolute -left-1 top-32 h-16 w-1 rounded-l-sm bg-[#2D2A26]" />
      </div>
    </div>
  )
}
