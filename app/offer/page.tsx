import HeroOffer from "@/components/offer/hero-offer"
import HowItWorks from "@/components/offer/how-it-works"
import FreeGifts from "@/components/offer/free-gifts"
import OfferSummary from "@/components/offer/offer-summary"
import OfferTestimonials from "@/components/offer/offer-testimonials"
import FinalOfferCTA from "@/components/offer/final-offer-cta"

export default function OfferPage() {
  return (
    <main className="min-h-screen">
      <HeroOffer />
      <HowItWorks />
      <FreeGifts />
      <OfferSummary />
      {/* <OfferTestimonials /> */}
      <FinalOfferCTA />
    </main>
  )
}
