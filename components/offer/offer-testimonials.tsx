"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Youssra",
    text: "This offer was incredible! I got the serum, a night mask, and two other products for such a great price. My skin has never looked better!",
    rating: 5,
    image: "/happy-woman-skincare-glow-blonde.jpg",
  },
  {
    name: "Manal",
    text: "The free gifts were full-size products, not samples! I love the eye gel and face cream. This bundle is worth every penny.",
    rating: 5,
    image: "/happy-woman-skincare-glow-brunette.jpg",
  },
  {
    name: "Bahia",
    text: "I was skeptical at first, but this offer is legit. The serum is amazing and the 20% off helped me try products I wouldn't have otherwise.",
    rating: 5,
    image: "/happy-woman-skincare-glow-asian.jpg",
  },
]

export default function OfferTestimonials() {
  return (
    <section className="py-20 bg-cream/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">Our Customers Love This Offer!</h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Join thousands of satisfied customers who took advantage of this exclusive bundle
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-charcoal/80 mb-6 leading-relaxed italic">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-charcoal">{testimonial.name}</p>
                  <p className="text-sm text-charcoal/60">Verified Customer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
