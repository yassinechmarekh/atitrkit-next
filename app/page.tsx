import HeroSection from "@/components/hero-section"
import ProductOverview from "@/components/product-overview"
import ProductVariants from "@/components/product-variants"
import ResultsTestimonials from "@/components/results-testimonials"
import NaturalIngredients from "@/components/natural-ingredients"
import FinalCTA from "@/components/final-cta"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ProductOverview />
      <ProductVariants />
      <ResultsTestimonials />
      <NaturalIngredients />
      <FinalCTA />
      <Footer />
    </main>
  )
}
