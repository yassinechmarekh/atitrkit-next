"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sara",
    rating: 5,
    text: "My skin has never looked better! The glow is real and it feels so hydrated.",
    image: "/happy-woman-skincare-glow-face-1.jpg",
  },
  {
    name: "Fatima Zahra",
    rating: 5,
    text: "I noticed visible results within 2 weeks. Fine lines are less noticeable and my skin feels plump.",
    image: "/happy-woman-skincare-glow-face-2.jpg",
  },
  {
    name: "Lina",
    rating: 5,
    text: "The texture is incredible - lightweight yet deeply nourishing. Worth every penny!",
    image: "/happy-woman-skincare-glow-face-3.jpg",
  },
];

export default function ResultsTestimonials() {
  return (
    <section id="testimonials" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-secondary/20 rounded-full mb-6">
            <span className="text-sm font-medium text-secondary-foreground">
              Real Results
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Visible Results Within Weeks
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who have transformed their
            skin
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 max-w-4xl mx-auto">
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
              98%
            </p>
            <p className="text-sm text-muted-foreground">
              Saw improved hydration
            </p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
              95%
            </p>
            <p className="text-sm text-muted-foreground">
              Noticed brighter skin
            </p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
              92%
            </p>
            <p className="text-sm text-muted-foreground">Reduced fine lines</p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
              2wks
            </p>
            <p className="text-sm text-muted-foreground">To see results</p>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">
                      {testimonial.name}
                    </p>
                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }).map(
                        (_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-primary text-primary"
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "{testimonial.text}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
