"use client"

import { useRef } from "react"
import Link from "next/link"
import { Download, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhoneMockup } from "@/components/phone-mockup"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { APK } from "@/lib/apk"

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden pt-20 mandala-pattern"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large mandala - top right */}
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] animate-spin-slow opacity-[0.03]">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <g fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary">
              <circle cx="100" cy="100" r="95" />
              <circle cx="100" cy="100" r="80" />
              <circle cx="100" cy="100" r="65" />
              <circle cx="100" cy="100" r="50" />
              <circle cx="100" cy="100" r="35" />
              <circle cx="100" cy="100" r="20" />
              {[...Array(12)].map((_, i) => (
                <line
                  key={i}
                  x1="100"
                  y1="5"
                  x2="100"
                  y2="195"
                  transform={`rotate(${i * 30} 100 100)`}
                />
              ))}
            </g>
          </svg>
        </div>

        {/* Small mandala - bottom left */}
        <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] animate-spin-slow opacity-[0.05]" style={{ animationDirection: "reverse" }}>
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <g fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary">
              <circle cx="100" cy="100" r="90" />
              <circle cx="100" cy="100" r="70" />
              <circle cx="100" cy="100" r="50" />
              <circle cx="100" cy="100" r="30" />
              {[...Array(8)].map((_, i) => (
                <path
                  key={i}
                  d="M100 10 Q130 50 100 100 Q70 150 100 190"
                  transform={`rotate(${i * 45} 100 100)`}
                />
              ))}
            </g>
          </svg>
        </div>

        {/* Floating diya lights */}
        <div className="absolute left-[10%] top-[20%] h-3 w-3 animate-float rounded-full bg-primary/40 blur-sm" />
        <div className="absolute right-[20%] top-[30%] h-2 w-2 animate-float-delayed rounded-full bg-primary/30 blur-sm" />
        <div className="absolute left-[30%] top-[60%] h-4 w-4 animate-float rounded-full bg-primary/20 blur-sm" />
        <div className="absolute right-[15%] bottom-[20%] h-3 w-3 animate-float-delayed rounded-full bg-primary/35 blur-sm" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left content */}
          <div
            className={cn(
              "text-center lg:text-left transition-all duration-1000",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Sacred Rituals Made Simple
              </span>
            </div>

            {/* Main heading */}
            <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Your Digital Companion for{" "}
              <span className="gradient-text">Sacred Rituals</span>
            </h1>

            {/* Subtitle */}
            <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
              Book verified priests, learn rituals, and perform poojas with confidence. 
              Experience the divine through modern technology.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25"
              >
                <a href={APK.url} download="shashtri.apk">
                  <Download className="mr-2 h-5 w-5" />
                  Download APK
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary/30 hover:bg-primary/10"
              >
                <Link href="#features">
                  Explore Rituals
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-8">
              <div>
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Verified Priests</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">100+</p>
                <p className="text-sm text-muted-foreground">Rituals</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Happy Users</p>
              </div>
            </div>
          </div>

          {/* Right content - Phone mockup */}
          <div
            className={cn(
              "relative flex justify-center transition-all duration-1000 delay-300",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            {/* Glow effect behind phone */}
            <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[100px]" />
            
            <div className="animate-float">
              <PhoneMockup
                imageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260329-WA0009-blTAo4XBHopWpHf6yBVpZ4nNSduhtY.jpg"
                alt="Shashtri App Home Screen"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
