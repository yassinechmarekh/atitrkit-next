"use client"

import { motion } from "framer-motion"
import { ShoppingCart, Tag, Gift } from "lucide-react"

const steps = [
  {
    icon: ShoppingCart,
    title: "Add AtitRite Serum",
    description: "Start by adding the AtitRite Serum to your cart.",
  },
  {
    icon: Tag,
    title: "Get 20% Off Second Product",
    description: "Choose your second product and automatically receive 20% off.",
  },
  {
    icon: Gift,
    title: "Select 3 Free Gifts",
    description: "Pick any 3 luxury skincare items from our curated selection.",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">How It Works</h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Three simple steps to unlock your exclusive AtitRite bundle
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative"
            >
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {index + 1}
              </div>

              {/* Card */}
              <div className="bg-cream/30 rounded-2xl p-8 h-full border border-sage/20 hover:border-sage/40 transition-all duration-300 hover:shadow-lg">
                <div className="w-16 h-16 bg-sage/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <step.icon className="w-8 h-8 text-sage" />
                </div>
                <h3 className="font-serif text-2xl text-charcoal mb-3 text-center">{step.title}</h3>
                <p className="text-charcoal/70 text-center leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
