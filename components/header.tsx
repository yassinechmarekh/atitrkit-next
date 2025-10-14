"use client"

import CartDrawer from "@/components/cart-drawer"
import Link from "next/link"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground font-serif font-bold text-lg">A</span>
          </div>
          <span className="font-serif text-2xl font-bold text-foreground">AtitRite</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/offer" className="text-sm font-medium hover:text-primary transition-colors">
            Special Offer
          </Link>
          <a href="/#product" className="text-sm font-medium hover:text-primary transition-colors">
            Product
          </a>
          <a href="/#benefits" className="text-sm font-medium hover:text-primary transition-colors">
            Benefits
          </a>
          <a href="/#ingredients" className="text-sm font-medium hover:text-primary transition-colors">
            Ingredients
          </a>
          <a href="/#testimonials" className="text-sm font-medium hover:text-primary transition-colors">
            Reviews
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <CartDrawer />

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger className="md:hidden">
              <Menu className="h-6 w-6 text-foreground" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] p-8">
              <nav className="flex flex-col gap-8 mt-8">
                <Link
                  href="/offer"
                  className="text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Special Offer
                </Link>
                <a
                  href="#product"
                  className="text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Product
                </a>
                <a
                  href="#benefits"
                  className="text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Benefits
                </a>
                <a
                  href="#ingredients"
                  className="text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Ingredients
                </a>
                <a
                  href="#testimonials"
                  className="text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Reviews
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
