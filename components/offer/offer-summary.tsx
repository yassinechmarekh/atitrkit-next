"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check, Clock } from "lucide-react"

const benefits = [
  "AtitRite Radiance Revealing Serum (30ml)",
  "20% off your second product",
  "3 free luxury skincare items of your choice",
  "Free shipping on orders over 500 Dhs",
  "Exclusive access to future offers",
]

export default function OfferSummary() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img src="/cosmetic-flat-lay-natural-beauty-products.jpg" alt="Background" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-cream/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-sage/20 shadow-xl"
          >
            {/* Urgency Badge */}
            <div className="flex items-center justify-center gap-2 bg-gold/20 text-gold px-6 py-2 rounded-full mb-8 w-fit mx-auto border border-gold/30">
              <Clock className="w-4 h-4" />
              <span className="font-medium text-sm">Limited-time offer while supplies last</span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 text-center text-balance">
              Your Complete Glow Bundle
            </h2>

            <p className="text-lg text-charcoal/80 text-center mb-8 leading-relaxed max-w-2xl mx-auto text-balance">
              Buy your AtitRite Serum now, enjoy -20% off your second purchase, and receive 3 free luxury skincare items
              — crafted for your glow.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 bg-sage rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-charcoal/80 text-lg">{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center">
              <Button
                size="lg"
                className="bg-amber-800/50 hover:bg-amber-800/80 text-white px-12 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Shop & Save Now
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
