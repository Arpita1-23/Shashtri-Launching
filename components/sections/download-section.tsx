"use client"

import { useRef } from "react"
import { Download, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhoneMockup } from "@/components/phone-mockup"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { APK } from "@/lib/apk"

export function DownloadSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section
      id="download"
      ref={ref}
      className="relative overflow-hidden py-24 mandala-pattern"
    >
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left - Phone mockup */}
          <div className={cn(
            "flex justify-center transition-all duration-700",
            isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
          )}>
            <div className="animate-float-delayed">
              <PhoneMockup
                imageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260329-WA0009-blTAo4XBHopWpHf6yBVpZ4nNSduhtY.jpg"
                alt="Shashtri App"
              />
            </div>
          </div>

          {/* Right - Download content */}
          <div className={cn(
            "text-center lg:text-left transition-all duration-700 delay-200",
            isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          )}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <Smartphone className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Available for Android</span>
            </div>

            <h2 className="mb-6 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              Start Your <span className="gradient-text">Spiritual Journey</span>
            </h2>

            <p className="mb-8 text-lg text-muted-foreground">
              Download the Shashtri app today and experience the divine through modern technology.
              Book verified priests, learn rituals, and perform poojas with confidence.
            </p>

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
            </div>

            {/* App info */}
            <div className="mt-8 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground lg:justify-start">
              <div>
                <span className="font-semibold text-foreground">Version:</span> {APK.version}
              </div>
              <div>
                <span className="font-semibold text-foreground">Size:</span> {APK.size}
              </div>
              <div>
                <span className="font-semibold text-foreground">Android:</span> {APK.android}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
