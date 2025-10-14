"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const gifts = [
  {
    id: 1,
    name: "Eau de Parfum",
    description:
      "A refined fragrance that enhances your natural charm and leaves a subtle, lasting impression.",
    image: "/parfum.png",
    price: 339.00,
  },
  {
    id: 2,
    name: "Sunscreen Lotion SPF 50+",
    description:
      "Water-resistant formula that effectively shields against UV rays while keeping your skin radiant and healthy.",
    image: "/sun.png",
    price: 220.00,
  },
  {
    id: 3,
    name: "Natural Soap (Square Shape)",
    description:
      "This square-shaped soap, made from natural ingredients, deeply cleanses while maintaining your skin’s hydration and healthy glow.",
    image: "/square-soap.png",
    price: 69.00,
  },
  {
    id: 4,
    name: "Natural Soap (Round Shape)",
    description:
      "This beautifully crafted round soap creates a rich, creamy lather with a natural scent, leaving your skin clean, smooth, and soothed.",
    image: "/disk-soap.png",
    price: 39.-0,
  },
];

export default function FreeGifts() {
  const [selectedGifts, setSelectedGifts] = useState<number[]>([]);

  const toggleGift = (id: number) => {
    if (selectedGifts.includes(id)) {
      setSelectedGifts(selectedGifts.filter((giftId) => giftId !== id));
    } else if (selectedGifts.length < 3) {
      setSelectedGifts([...selectedGifts, id]);
    }
  };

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
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
            Choose Your Gifts
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-2">
            Select any 3 luxury skincare items to complete your bundle
          </p>
          <p className="text-gold font-semibold">
            {selectedGifts.length} of 3 selected
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {gifts.map((gift, index) => {
            const isSelected = selectedGifts.includes(gift.id);
            const isDisabled = !isSelected && selectedGifts.length >= 3;

            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative"
              >
                <div
                  className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "ring-4 ring-gold scale-105"
                      : isDisabled
                      ? "opacity-50"
                      : "hover:scale-105"
                  }`}
                  onClick={() => !isDisabled && toggleGift(gift.id)}
                >
                  {/* Selection Badge */}
                  {isSelected && (
                    <div className="absolute top-4 right-4 z-10 w-10 h-10 bg-gold rounded-full flex items-center justify-center shadow-lg">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                  )}

                  {/* Image */}
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={gift.image || "/placeholder.svg"}
                      alt={gift.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-charcoal mb-2">
                      {gift.name}
                    </h3>
                    <p className="text-sm text-charcoal/70 mb-4 leading-relaxed">
                      {gift.description}
                    </p>
                    <span className={'font-semibold'}>{gift.price} Dhs</span>
                    <Button
                      variant={isSelected ? "default" : "outline"}
                      className={`w-full mt-2 ${
                        isSelected
                          ? "bg-gold hover:bg-gold/90 text-white"
                          : "border-sage text-sage hover:bg-sage/10"
                      }`}
                      disabled={isDisabled}
                    >
                      {isSelected ? "Selected" : "Select Gift"}
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
