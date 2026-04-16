import { Navbar } from "@/components/navbar"
import { CursorGlow } from "@/components/cursor-glow"
import { HeroSection } from "@/components/sections/hero-section"
import { HowItWorksSection } from "@/components/sections/how-it-works-section"
import { AppCarousel } from "@/components/sections/app-carousel-section"
import { FeaturesSection } from "@/components/sections/features-section"
import { AboutSection } from "@/components/sections/about-section"
import { DownloadSection } from "@/components/sections/download-section"
import { FutureSection } from "@/components/sections/future-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <AppCarousel />
      <AboutSection />
      <DownloadSection />
      <FutureSection />
      <Footer />
    </main>
  )
}
