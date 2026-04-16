"use client"

import { useRef } from "react"
import { Search, UserCheck, Calendar } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const steps = [
  {
    icon: Search,
    title: "Choose a Ritual",
    description:
      "Browse through our extensive library of Hindu rituals. Find the perfect puja for your occasion with detailed explanations and requirements.",
    step: "01",
  },
  {
    icon: UserCheck,
    title: "Select a Verified Priest",
    description:
      "Choose from our network of verified, experienced priests. View ratings, specializations, and availability to find your perfect match.",
    step: "02",
  },
  {
    icon: Calendar,
    title: "Book and Perform",
    description:
      "Select an auspicious date and time, book your priest, and perform the ritual with complete guidance and samagri lists.",
    step: "03",
  },
]

export function HowItWorksSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section
      id="how-it-works"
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
            Simple Process
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            How Shashtri Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Experience the divine in three simple steps. Our platform makes booking 
            and performing rituals effortless.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary/50 via-primary to-primary/50 lg:block" />

          <div className="grid gap-12 lg:gap-24">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className={cn(
                  "relative transition-all duration-700",
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                )}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div
                  className={cn(
                    "grid items-center gap-8 lg:grid-cols-2 lg:gap-16",
                    index % 2 === 1 && "lg:grid-flow-dense"
                  )}
                >
                  {/* Content */}
                  <div className={cn("text-center lg:text-left", index % 2 === 1 && "lg:col-start-2")}>
                    <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <step.icon className="h-8 w-8" />
                    </div>
                    <h3 className="mb-4 font-serif text-2xl font-bold text-foreground sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="text-lg text-muted-foreground">
                      {step.description}
                    </p>
                  </div>

                  {/* Step number card */}
                  <div className={cn("flex justify-center", index % 2 === 1 && "lg:col-start-1")}>
                    <div className="relative">
                      {/* Step indicator on line */}
                      <div className="absolute left-1/2 top-1/2 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary lg:block" />
                      
                      <div className="rounded-3xl border border-border bg-card p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
                        <span className="gradient-text font-serif text-8xl font-bold">
                          {step.step}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
