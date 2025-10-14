"use client"

export default function ProductOverview() {
  return (
    <section id="product" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/about.png"
                alt="AtitRite Serum Texture"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative element */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-secondary/20 rounded-full">
              <span className="text-sm font-medium text-secondary-foreground">The Formula</span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
              Pure Science Meets Natural Beauty
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              AtitRite Serum is formulated with pure hyaluronic acid and rare botanical extracts. It absorbs quickly,
              leaving your skin soft, radiant, and deeply nourished.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">💧</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Deep Hydration</h3>
                  <p className="text-muted-foreground">
                    Hyaluronic acid penetrates deep to restore moisture balance and plumpness.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Luminous Glow</h3>
                  <p className="text-muted-foreground">
                    Botanical extracts brighten and even out skin tone for a natural radiance.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🌿</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Lightweight Texture</h3>
                  <p className="text-muted-foreground">Silky, non-greasy formula absorbs instantly without residue.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
