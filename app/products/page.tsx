import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      name: "Fresh Vegetables",
      category: "Vegetables",
      image: "/colorful-vegetables.png",
      description: "Premium quality vegetables from trusted farms worldwide",
      origin: "Various",
      season: "Year-round",
    },
    {
      id: 2,
      name: "Tropical Fruits",
      category: "Fruits",
      image: "/tropical-fruits-still-life.png",
      description: "Exotic fruits from tropical regions across the globe",
      origin: "Southeast Asia",
      season: "Year-round",
    },
    {
      id: 3,
      name: "Citrus Fruits",
      category: "Fruits",
      image: "/citrus-fruits-arrangement.png",
      description: "Fresh citrus from premium orchards and groves",
      origin: "Mediterranean",
      season: "Winter-Spring",
    },
    {
      id: 4,
      name: "Leafy Greens",
      category: "Vegetables",
      image: "/organic-leafy-greens.png",
      description: "Organic leafy vegetables and fresh herbs",
      origin: "Europe",
      season: "Year-round",
    },
    {
      id: 5,
      name: "Root Vegetables",
      category: "Vegetables",
      image: "/root-vegetables-collection.png",
      description: "Fresh root vegetables including carrots, potatoes, and beets",
      origin: "Various",
      season: "Fall-Winter",
    },
    {
      id: 6,
      name: "Stone Fruits",
      category: "Fruits",
      image: "/stone-fruits-peaches-plums.png",
      description: "Juicy stone fruits including peaches, plums, and apricots",
      origin: "Mediterranean",
      season: "Summer",
    },
    {
      id: 7,
      name: "Berries",
      category: "Fruits",
      image: "/mixed-berries-collection.png",
      description: "Fresh berries including strawberries, blueberries, and raspberries",
      origin: "North America",
      season: "Summer",
    },
    {
      id: 8,
      name: "Exotic Vegetables",
      category: "Vegetables",
      image: "/exotic-vegetables-asian.png",
      description: "Specialty Asian vegetables and unique varieties",
      origin: "Asia",
      season: "Year-round",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/">
                <h1 className="text-2xl font-black text-primary font-sans cursor-pointer">gill234</h1>
              </Link>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link
                href="/"
                className="text-foreground hover:text-secondary transition-colors font-serif font-semibold"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-foreground hover:text-secondary transition-colors font-serif font-semibold"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="text-foreground hover:text-secondary transition-colors font-serif font-semibold"
              >
                Services
              </Link>
              <Link href="/products" className="text-secondary font-serif font-semibold">
                Products
              </Link>
              <Link
                href="/contact"
                className="text-foreground hover:text-secondary transition-colors font-serif font-semibold"
              >
                Contact
              </Link>
              <Link
                href="/faq"
                className="text-foreground hover:text-secondary transition-colors font-serif font-semibold"
              >
                FAQ
              </Link>
            </div>
            <Button className="md:hidden bg-secondary hover:bg-secondary/90">Menu</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/5 to-secondary/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-black text-foreground mb-6 font-sans">
              Our <span className="text-secondary">Products</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif leading-relaxed">
              Discover our extensive range of premium fresh fruits and vegetables sourced from the world's finest farms
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            <div className="flex-1 max-w-md">
              <Input type="text" placeholder="Search products..." className="w-full" />
            </div>
            <div className="flex gap-4">
              <select className="px-4 py-2 border border-border rounded-md bg-input text-foreground font-serif">
                <option value="">All Categories</option>
                <option value="fruits">Fruits</option>
                <option value="vegetables">Vegetables</option>
              </select>
              <select className="px-4 py-2 border border-border rounded-md bg-input text-foreground font-serif">
                <option value="">All Seasons</option>
                <option value="year-round">Year-round</option>
                <option value="summer">Summer</option>
                <option value="winter">Winter</option>
                <option value="fall">Fall</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Gallery */}
      <section className="pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-card rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-secondary/90 text-secondary-foreground px-2 py-1 rounded-full text-xs font-semibold font-serif">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-card-foreground mb-2 font-sans text-lg">{product.name}</h3>
                  <p className="text-sm text-muted-foreground font-serif leading-relaxed mb-4">{product.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-serif">Origin:</span>
                      <span className="font-semibold text-card-foreground font-serif">{product.origin}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-serif">Season:</span>
                      <span className="font-semibold text-card-foreground font-serif">{product.season}</span>
                    </div>
                  </div>
                  <Button className="w-full bg-secondary hover:bg-secondary/90">Request Quote</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 font-sans">Need Custom Products?</h2>
          <p className="text-lg text-muted-foreground mb-8 font-serif leading-relaxed">
            Don't see what you're looking for? We can source specific products based on your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-4">
                Contact Us
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-3xl font-black mb-4 font-sans">gill234</h3>
            <p className="text-primary-foreground/80 mb-8 text-lg font-serif">Premium Import & Export Services</p>
            <div className="flex justify-center space-x-8 mb-8">
              <Link
                href="/"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-serif"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-serif"
              >
                About
              </Link>
              <Link
                href="/services"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-serif"
              >
                Services
              </Link>
              <Link
                href="/products"
                className="text-primary-foreground hover:text-primary-foreground transition-colors font-serif"
              >
                Products
              </Link>
              <Link
                href="/contact"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-serif"
              >
                Contact
              </Link>
            </div>
            <div className="mt-8 pt-8 border-t border-primary-foreground/20">
              <p className="text-primary-foreground/60 font-serif">&copy; 2024 gill234. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
