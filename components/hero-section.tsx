"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/contexts/cart-context";

export default function HeroSection() {
  const { addItem } = useCart();

  const handleShopNow = () => {
    // Add the most popular 30ml serum to cart
    addItem({
      id: "serum-30ml",
      name: "AtitRite Serum",
      price: 39.99,
      size: "30ml",
      image: "/cosmetic-bottle-30ml-luxury-serum-gold.jpg",
      type: "serum",
    });
    // Scroll to product section
    document.getElementById("benefits")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted to-background pt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-block px-4 py-2 bg-secondary/20 rounded-full">
              <span className="text-sm font-medium text-secondary-foreground">
                Premium Skincare
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance">
              Discover AtitRite's Radiance Revealing Serum
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-pretty">
              Deep hydration, luminous glow, and silky texture.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full group"
                onClick={handleShopNow}
              >
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 rounded-full border-2 bg-transparent"
                onClick={() =>
                  document
                    .getElementById("product")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Learn More
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-8">
              <div>
                <p className="text-3xl font-bold text-foreground">100%</p>
                <p className="text-sm text-muted-foreground">Natural</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">Cruelty</p>
                <p className="text-sm text-muted-foreground">Free</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">Vegan</p>
                <p className="text-sm text-muted-foreground">Formula</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div
            className="relative animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/hero.png"
                alt="AtitRite Radiance Serum"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-xl border border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <p className="font-bold text-foreground">Visible Results</p>
                  <p className="text-sm text-muted-foreground">In 2 weeks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
