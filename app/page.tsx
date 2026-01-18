import { HeroSection } from "@/components/hero-section"
import { FeaturedProjects } from "@/components/featured-projects"
import { MapSection } from "@/components/map-section"
import { ComparisonTable } from "@/components/comparison-table"
import { Testimonials } from "@/components/testimonials"
import { MortgageCalculator } from "@/components/mortgage-calculator"
import { Blog } from "@/components/blog"
import { FAQ } from "@/components/faq"
import { Resources } from "@/components/resources"
import { Footer } from "@/components/footer"
import { ChatWidget } from "@/components/chat-widget"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturedProjects />
      <MapSection />
      <ComparisonTable />
      <Testimonials />
      <MortgageCalculator />
      <Blog />
      <FAQ />
      <Resources />
      <Footer />
      <ChatWidget />
    </main>
  )
}
