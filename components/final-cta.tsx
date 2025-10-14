"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

export default function FinalCTA() {
  const { addItem } = useCart()

  const handleOrder = () => {
    addItem({
      id: "serum-30ml",
      name: "AtitRite Serum",
      price: 39.99,
      size: "30ml",
      image: "/cosmetic-bottle-30ml-luxury-serum-gold.jpg",
      type: "serum",
    })
  }

  return (
    <section className="py-24 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/skincare-beauty-woman-minimal-background-glowing.jpg"
                alt="Radiant Skin"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-8 text-center lg:text-left">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Ready to Reveal Your Natural Glow?
            </h2>

            <p className="text-xl text-muted-foreground leading-relaxed">
              Join thousands of women who have discovered the secret to radiant, youthful skin. Experience the AtitRite
              difference today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full group"
                onClick={handleOrder}
              >
                Order Your AtitRite Serum Today
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="flex items-center gap-6 justify-center lg:justify-start pt-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span className="text-sm text-muted-foreground">Free Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span className="text-sm text-muted-foreground">30-Day Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span className="text-sm text-muted-foreground">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
