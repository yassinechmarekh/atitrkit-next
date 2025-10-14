"use client"

const ingredients = [
  {
    name: "Hyaluronic Acid",
    benefit: "Deep hydration & plumping",
    image: "/hyaluronic-acid-drops-serum.jpg",
  },
  {
    name: "Vitamin C",
    benefit: "Brightening & antioxidant",
    image: "/vitamin-c-serum-orange.png",
  },
  {
    name: "Aloe Vera",
    benefit: "Soothing & healing",
    image: "/aloe-vera-plant-natural.jpg",
  },
  // {
  //   name: "Botanical Extracts",
  //   benefit: "Nourishing & rejuvenating",
  //   image: "/botanical-extracts-natural-skincare.jpg",
  // },
]

export default function NaturalIngredients() {
  return (
    <section id="ingredients" className="py-24 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-secondary/20 rounded-full mb-6">
            <span className="text-sm font-medium text-secondary-foreground">Pure & Natural</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Powered by Nature's Finest
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Each drop of AtitRite Serum is enriched with powerful natural actives for visibly healthier skin.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {ingredients.map((ingredient, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="aspect-square rounded-2xl overflow-hidden mb-4 bg-card shadow-lg group-hover:shadow-xl transition-all duration-300">
                <img
                  src={ingredient.image || "/placeholder.svg"}
                  alt={ingredient.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-1">{ingredient.name}</h3>
              <p className="text-sm text-muted-foreground">{ingredient.benefit}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌱</span>
              </div>
              <h4 className="font-bold text-foreground">100% Natural</h4>
              <p className="text-sm text-muted-foreground">No synthetic fragrances or harsh chemicals</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🐰</span>
              </div>
              <h4 className="font-bold text-foreground">Cruelty-Free</h4>
              <p className="text-sm text-muted-foreground">Never tested on animals, certified vegan</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">♻️</span>
              </div>
              <h4 className="font-bold text-foreground">Sustainable</h4>
              <p className="text-sm text-muted-foreground">Eco-friendly packaging and sourcing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
