'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  HomeDashboardScreen,
  ExploreRitualsScreen,
  RitualDetailsScreen,
  VerifiedPriestsScreen,
  SeamlessBookingScreen,
} from '@/components/phone-screens'

const APP_SCREENS = [
  {
    title: 'Home Dashboard',
    description: 'Your personalized spiritual hub. Quick access to featured rituals, upcoming bookings, and sacred recommendations tailored for you.',
    Screen: HomeDashboardScreen,
  },
  {
    title: 'Explore Rituals',
    description: 'Browse through hundreds of authentic rituals. From daily poojas to grand ceremonies, find the perfect ritual for every occasion.',
    Screen: ExploreRitualsScreen,
  },
  {
    title: 'Ritual Details',
    description: "Deep dive into each ritual's significance, duration, requirements, and what's included. Make informed spiritual decisions.",
    Screen: RitualDetailsScreen,
  },
  {
    title: 'Verified Priests',
    description: 'Connect with experienced, verified priests from across the country. Read reviews, check availability, and choose your guide.',
    Screen: VerifiedPriestsScreen,
  },
  {
    title: 'Seamless Booking',
    description: 'Book your ritual in seconds. Select date, time, and confirm. Secure payments with complete transparency.',
    Screen: SeamlessBookingScreen,
  },
]

export function AppCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % APP_SCREENS.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoPlay])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlay(false)
    setTimeout(() => setIsAutoPlay(true), 10000)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % APP_SCREENS.length)
    setIsAutoPlay(false)
    setTimeout(() => setIsAutoPlay(true), 10000)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + APP_SCREENS.length) % APP_SCREENS.length)
    setIsAutoPlay(false)
    setTimeout(() => setIsAutoPlay(true), 10000)
  }

  const screen = APP_SCREENS[currentSlide]
  const CurrentScreen = screen.Screen

  return (
    <section id="app-preview" className="relative overflow-hidden py-24 mandala-pattern">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
            App Preview
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Explore the Experience
          </h2>
          
          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mb-8">
            {APP_SCREENS.map((_, index) => (
              <div
                key={index}
                className={`h-1 rounded-full transition-all duration-500 ${
                  index === currentSlide
                    ? 'w-8 bg-primary'
                    : 'w-2 bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Counter Badge */}
        <div className="flex justify-center mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
            Step {currentSlide + 1} of {APP_SCREENS.length}
          </span>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-12">
          {/* Left: Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 transition-all duration-500">
              {screen.title}
            </h3>
            <p className="text-lg text-foreground/70 mb-10 leading-relaxed max-w-md mx-auto lg:mx-0">
              {screen.description}
            </p>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={prevSlide}
                className="w-10 h-10 rounded-full bg-secondary/50 hover:bg-secondary border border-border/50"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <div className="flex gap-2">
                {APP_SCREENS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-10 h-10 rounded-full font-semibold transition-all duration-300 border ${
                      index === currentSlide
                        ? 'bg-primary text-primary-foreground border-primary scale-110 shadow-lg shadow-primary/30'
                        : 'bg-secondary/30 text-foreground/60 border-border/50 hover:bg-secondary/50 hover:border-border'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={nextSlide}
                className="w-10 h-10 rounded-full bg-secondary/50 hover:bg-secondary border border-border/50"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Right: Phone Mockup */}
          <div className="flex justify-center order-1 lg:order-2">
            <div className="relative animate-float">
              {/* Phone Frame - Light themed to match app screens */}
              <div className="relative bg-[#2D2A26] rounded-[40px] p-3 shadow-2xl shadow-primary/20 w-[280px] h-[580px] border border-primary/30">
                {/* Dynamic Notch */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-[#2D2A26] rounded-full z-20 flex items-center justify-center">
                  <div className="w-16 h-4 bg-[#1a1816] rounded-full" />
                </div>

                {/* Camera Dots */}
                <div className="absolute top-5 right-8 flex gap-1 z-20">
                  <div className="w-2 h-2 bg-[#4a4540] rounded-sm" />
                  <div className="w-2 h-2 bg-[#4a4540] rounded-full" />
                </div>

                {/* Screen Content */}
                <div className="relative w-full h-full bg-[#F7F1E3] rounded-[32px] overflow-hidden">
                  <div className="absolute inset-0 transition-all duration-700 ease-in-out">
                    <CurrentScreen />
                  </div>
                </div>

                {/* Inner Border */}
                <div className="absolute inset-3 rounded-[32px] border border-primary/20 pointer-events-none" />
              </div>

              {/* Phone Glow Effect */}
              <div className="absolute -inset-8 bg-primary/20 rounded-[60px] blur-3xl opacity-60 -z-10" />
            </div>
          </div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="w-full h-1 bg-secondary/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-700 ease-out"
            style={{ width: `${((currentSlide + 1) / APP_SCREENS.length) * 100}%` }}
          />
        </div>
      </div>
    </section>
  )
}
