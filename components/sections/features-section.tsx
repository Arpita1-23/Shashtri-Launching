"use client"

import { useRef } from "react"
import { Users, BookOpen, Calendar, Package, CreditCard, Star } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: Users,
    title: "Priest Marketplace",
    description: "Access a network of verified priests with ratings, reviews, and experience details. Find the perfect match for your ritual.",
  },
  {
    icon: BookOpen,
    title: "Ritual Knowledge Library",
    description: "Learn about rituals, their significance, and step-by-step vidhi. Understand the spiritual meaning behind each ceremony.",
  },
  {
    icon: Calendar,
    title: "Muhurat & Panchang",
    description: "Find auspicious dates and timings for your rituals. Access daily panchang, tithi, and nakshatra information.",
  },
  {
    icon: Package,
    title: "Samagri Integration",
    description: "Get complete lists of items required for each ritual. Know exactly what you need before the ceremony begins.",
  },
  {
    icon: CreditCard,
    title: "Secure Booking",
    description: "Easy and transparent booking process with secure payments. No hidden charges, no surprises.",
  },
  {
    icon: Star,
    title: "Quality Assurance",
    description: "Every priest is verified and rated by our community. Read genuine reviews before making your choice.",
  },
]

export function FeaturesSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section
      id="features"
      ref={ref}
      className="relative overflow-hidden py-24 mandala-pattern"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={cn(
            "mb-16 text-center transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
            Core Features
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Everything You Need for Sacred Rituals
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Comprehensive tools and features to make your spiritual journey seamless and meaningful.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "group rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 transition-all duration-500 hover:border-primary/60 hover:bg-card hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-7 w-7" />
              </div>

              {/* Content */}
              <h3 className="mb-3 font-serif text-xl font-bold text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
