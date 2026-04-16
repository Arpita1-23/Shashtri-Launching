"use client"

import { useRef } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const flowSteps = [
  { label: "User", color: "bg-primary" },
  { label: "Ritual", color: "bg-primary/80" },
  { label: "Priest", color: "bg-primary/60" },
  { label: "Booking", color: "bg-primary/80" },
  { label: "Completion", color: "bg-primary" },
]

export function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-secondary/30 py-24"
    >
      <div className="absolute inset-0 mandala-pattern opacity-50" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div
            className={cn(
              "transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              About Shashtri
            </p>
            <h2 className="mb-6 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              Modernizing Access to <span className="gradient-text">Traditional Hindu Rituals</span>
            </h2>
            <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
              Shashtri bridges the gap between ancient wisdom and modern convenience. 
              We connect users with verified priests and provide structured ritual guidance, 
              making sacred ceremonies accessible to everyone, everywhere.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our mission is to preserve and promote Hindu traditions while embracing 
              technology to serve devotees better. Whether you&apos;re planning a grand 
              wedding ceremony or a simple daily puja, Shashtri is your trusted companion.
            </p>
          </div>

          {/* Right content - Logo and flow diagram */}
          <div
            className={cn(
              "transition-all duration-700 delay-200",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            {/* Logo */}
            <div className="mb-12 flex justify-center">
              <div className="relative h-48 w-48 overflow-hidden rounded-full border-4 border-primary shadow-xl shadow-primary/20">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20design%20%281%29-0A8OZ19Iz2TRpSMgNJHVoAmzmDscSb.png"
                  alt="Shashtri - Priest performing aarti"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Flow diagram */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <p className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                The Shashtri Ecosystem
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {flowSteps.map((step, index) => (
                  <div key={step.label} className="flex items-center">
                    <div className={cn("rounded-lg px-4 py-2 text-sm font-medium text-primary-foreground", step.color)}>
                      {step.label}
                    </div>
                    {index < flowSteps.length - 1 && (
                      <ArrowRight className="mx-2 h-4 w-4 text-primary/50" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
