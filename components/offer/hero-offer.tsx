"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function HeroOffer() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-white to-sage/10">
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-gold/20 text-gold px-6 py-2 rounded-full mb-6 border border-gold/30"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-medium text-sm">
              Limited Time Exclusive Offer
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl text-charcoal mb-6 text-balance"
          >
            Exclusive AtitRite Offer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-serif text-3xl md:text-4xl text-gold mb-4 text-balance"
          >
            Reveal Your Glow, Save More!
          </motion.p>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl text-charcoal/80 mb-8 max-w-3xl mx-auto leading-relaxed text-balance"
          >
            Buy the AtitRite Serum and enjoy{" "}
            <span className="font-semibold text-gold">-20% off</span> your
            second product +{" "}
            <span className="font-semibold text-gold">3 free gifts</span> of
            your choice.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button
              size="lg"
              className="bg-amber-800/60 hover:bg-amber-800/80 text-white px-12 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Claim This Offer Now
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
