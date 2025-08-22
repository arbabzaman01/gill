import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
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
              <Link href="/about" className="text-secondary font-serif font-semibold">
                About Us
              </Link>
              <Link
                href="/services"
                className="text-foreground hover:text-secondary transition-colors font-serif font-semibold"
              >
                Services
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
              About <span className="text-secondary">gill234</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif leading-relaxed">
              Your trusted partner in premium import and export of fresh fruits and vegetables across international
              markets
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 font-sans">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6 font-serif leading-relaxed">
                Founded with a vision to bridge the gap between premium produce suppliers and international markets,
                gill234 has established itself as a reliable partner in the import and export industry.
              </p>
              <p className="text-lg text-muted-foreground mb-6 font-serif leading-relaxed">
                We specialize in sourcing the finest fruits and vegetables from trusted farms and delivering them to
                markets across Dubai, Saudi Arabia, China, and Qatar, ensuring freshness and quality at every step.
              </p>
              <p className="text-lg text-muted-foreground font-serif leading-relaxed">
                Our commitment to excellence, combined with advanced logistics and cold chain management, has made us a
                preferred choice for businesses seeking reliable produce supply chains.
              </p>
            </div>
            <div className="relative">
              <img
                src="/fresh-produce-warehouse.png"
                alt="gill234 warehouse operations"
                className="rounded-xl shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-card rounded-xl p-8 shadow-sm border border-border">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl text-secondary">🎯</span>
              </div>
              <h3 className="text-2xl font-black text-card-foreground mb-4 font-sans">Our Mission</h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                To provide premium quality fresh produce through reliable import and export services, connecting global
                suppliers with international markets while maintaining the highest standards of freshness, quality, and
                customer satisfaction.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 shadow-sm border border-border">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl text-accent">🌍</span>
              </div>
              <h3 className="text-2xl font-black text-card-foreground mb-4 font-sans">Our Vision</h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                To become the leading import and export company in the fresh produce industry, recognized for our
                commitment to quality, innovation in logistics, and building lasting partnerships across global markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 font-sans">Our Values</h2>
            <p className="text-lg text-muted-foreground font-serif">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-secondary">🌟</span>
              </div>
              <h3 className="font-bold text-foreground mb-2 font-sans text-xl">Quality First</h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                We never compromise on quality, ensuring every product meets our rigorous standards
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-secondary">🤝</span>
              </div>
              <h3 className="font-bold text-foreground mb-2 font-sans text-xl">Trust & Reliability</h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                Building long-term relationships through consistent delivery and transparent communication
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-secondary">🚀</span>
              </div>
              <h3 className="font-bold text-foreground mb-2 font-sans text-xl">Innovation</h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                Continuously improving our processes and adopting new technologies for better service
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 font-sans">Ready to Partner With Us?</h2>
          <p className="text-lg text-muted-foreground mb-8 font-serif leading-relaxed">
            Join the growing network of businesses that trust gill234 for their fresh produce needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-4">
                Get In Touch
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
                className="text-primary-foreground hover:text-primary-foreground transition-colors font-serif"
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
