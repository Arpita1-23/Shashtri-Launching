"use client"

import { useRef } from "react"
import { PhoneMockup } from "@/components/phone-mockup"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const screens = [
  {
    title: "Home Page",
    description: "Discover featured rituals, verified pandits, and personalized recommendations right from the home screen.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260329-WA0009-blTAo4XBHopWpHf6yBVpZ4nNSduhtY.jpg",
  },
  {
    title: "Spiritual Store",
    description: "Browse sacred items, spiritual books, and divine offerings for your rituals and daily practice.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260329-WA0008-FC29WQseZuTK82s2WQKhq1yEESdtFt.jpg",
  },
]

export function AppScreensSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section
      id="screens"
      ref={ref}
      className="relative overflow-hidden py-24 mandala-pattern"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={cn(
            "mb-16 text-center transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
            App Preview
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Beautiful. Intuitive. Spiritual.
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Explore the Shashtri app experience designed with care and devotion.
          </p>
        </div>

        {/* Screens showcase */}
        <div className="grid gap-16 md:grid-cols-2 lg:gap-24">
          {screens.map((screen, index) => (
            <div
              key={screen.title}
              className={cn(
                "group transition-all duration-700",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative mb-8 flex justify-center">
                {/* Glow effect */}
                <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[80px] transition-all duration-500 group-hover:bg-primary/20" />
                
                <div className="transition-transform duration-500 group-hover:-translate-y-3 animate-float-slow">
                  <PhoneMockup
                    imageSrc={screen.image}
                    alt={screen.title}
                  />
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="mb-2 font-serif text-2xl font-bold text-foreground">
                  {screen.title}
                </h3>
                <p className="text-muted-foreground">
                  {screen.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional screens preview hint */}
        <div
          className={cn(
            "mt-16 text-center transition-all duration-700 delay-500",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <p className="text-muted-foreground">
            More screens including Ritual Listings, Priest Profiles, Booking Flow, and Horoscope coming in the full app.
          </p>
        </div>
      </div>
    </section>
  )
}
