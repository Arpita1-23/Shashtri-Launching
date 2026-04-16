"use client"

import { useRef } from "react"
import { Video, Brain, Bell, ShoppingBag } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const futureFeatures = [
  {
    icon: Video,
    title: "Video Call Rituals",
    description: "Perform rituals virtually with priests through HD video calls. Perfect for those who can't travel.",
    status: "Coming Q2 2026",
  },
  {
    icon: Brain,
    title: "AI Horoscope Guidance",
    description: "Get personalized horoscope readings and spiritual guidance powered by advanced AI.",
    status: "Coming Q3 2026",
  },
  {
    icon: Bell,
    title: "Spiritual Notifications",
    description: "Receive reminders for festivals, auspicious days, and personalized spiritual insights.",
    status: "Coming Q2 2026",
  },
  {
    icon: ShoppingBag,
    title: "Vendor Marketplace",
    description: "Shop for puja items, spiritual books, and sacred artifacts from verified vendors.",
    status: "Coming Q4 2026",
  },
]

export function FutureSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-secondary/30 py-24"
    >
      <div className="absolute inset-0 mandala-pattern opacity-50" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={cn(
            "mb-16 text-center transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
            Future Vision
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            What&apos;s Coming Next
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We&apos;re constantly evolving to serve you better. Here&apos;s a glimpse of what&apos;s on our roadmap.
          </p>
        </div>

        {/* Future features grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {futureFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Status badge */}
              <div className="mb-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {feature.status}
              </div>

              {/* Icon */}
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>

              {/* Content */}
              <h3 className="mb-2 font-serif text-lg font-bold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative gradient */}
              <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:bg-primary/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
