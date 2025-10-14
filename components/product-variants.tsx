"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

export default function ProductVariants() {
  const { addItem } = useCart()

  const product20ml = {
    id: "serum-20ml",
    name: "AtitRite Serum",
    price: 159.00,
    size: "20ml",
    image: "/20ml.png",
    type: "serum" as const,
  }

  const product30ml = {
    id: "serum-30ml",
    name: "AtitRite Serum",
    price: 179.00,
    size: "30ml",
    image: "/30ml.png",
    type: "serum" as const,
  }

  return (
    <section id="benefits" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-secondary/20 rounded-full mb-6">
            <span className="text-sm font-medium text-secondary-foreground">Choose Your Size</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Two Sizes to Match Your Routine
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you're trying our formula for the first time or ready for your daily ritual
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* 20ml Variant */}
          <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl group">
            <CardContent className="p-8">
              <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-muted">
                <img
                  src={product20ml.image || "/placeholder.svg"}
                  alt="20ml AtitRite Serum"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="space-y-4">
                <div className="inline-block px-3 py-1 bg-secondary/20 rounded-full">
                  <span className="text-xs font-medium text-secondary-foreground">Travel Size</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-foreground">20ml Serum</h3>

                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-foreground">{product20ml.price} Dhs</span>
                </div>

                <p className="text-muted-foreground">Perfect for travel or to try the formula.</p>

                <ul className="space-y-2 pt-4">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-secondary" />
                    <span>2-3 weeks supply</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-secondary" />
                    <span>TSA-friendly size</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-secondary" />
                    <span>Premium glass bottle</span>
                  </li>
                </ul>

                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full py-6 mt-6"
                  onClick={() => addItem(product20ml)}
                >
                  Add to Cart
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 30ml Variant - Featured */}
          <Card className="border-2 border-primary hover:shadow-2xl transition-all duration-300 relative group">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium">
              Most Popular
            </div>
            <CardContent className="p-8">
              <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-muted">
                <img
                  src={product30ml.image || "/placeholder.svg"}
                  alt="30ml AtitRite Serum"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="space-y-4">
                <div className="inline-block px-3 py-1 bg-primary/20 rounded-full">
                  <span className="text-xs font-medium text-primary">Full Size</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-foreground">30ml Serum</h3>

                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-foreground">{product30ml.price} Dhs</span>
                  <span className="text-sm text-muted-foreground line-through">249.00 Dhs</span>
                </div>

                <p className="text-muted-foreground">Ideal for your full daily skincare routine.</p>

                <ul className="space-y-2 pt-4">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>4-6 weeks supply</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Best value per ml</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Premium glass bottle</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Free shipping included</span>
                  </li>
                </ul>

                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full py-6 mt-6"
                  onClick={() => addItem(product30ml)}
                >
                  Add to Cart
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
