import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ServicesPage() {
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
              <Link href="/services" className="text-secondary font-serif font-semibold">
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
              Our <span className="text-secondary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif leading-relaxed">
              Comprehensive import and export solutions for fresh fruits and vegetables across international markets
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Import Services */}
            <div className="bg-card rounded-xl p-8 shadow-sm border border-border">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl text-secondary">📥</span>
              </div>
              <h3 className="text-2xl font-black text-card-foreground mb-4 font-sans">Import Services</h3>
              <p className="text-muted-foreground mb-6 font-serif leading-relaxed">
                We source premium fresh produce from trusted suppliers worldwide and import them to your local markets.
              </p>
              <ul className="space-y-3 text-muted-foreground font-serif">
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  Global supplier network and sourcing
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  Quality inspection and certification
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  Customs clearance and documentation
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mr-2">•</span>
                  Cold chain logistics and delivery
                </li>
              </ul>
            </div>

            {/* Export Services */}
            <div className="bg-card rounded-xl p-8 shadow-sm border border-border">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl text-accent">📤</span>
              </div>
              <h3 className="text-2xl font-black text-card-foreground mb-4 font-sans">Export Services</h3>
              <p className="text-muted-foreground mb-6 font-serif leading-relaxed">
                We help local producers reach international markets with our comprehensive export solutions.
              </p>
              <ul className="space-y-3 text-muted-foreground font-serif">
                <li className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  Market research and buyer connections
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  Export documentation and compliance
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  International shipping coordination
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  Payment processing and trade finance
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 font-sans">Specialized Solutions</h2>
            <p className="text-lg text-muted-foreground font-serif">
              Additional services to support your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-secondary">❄️</span>
              </div>
              <h3 className="font-bold text-card-foreground mb-3 font-sans text-lg">Cold Chain Management</h3>
              <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                Advanced temperature-controlled logistics ensuring produce freshness from farm to market
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-secondary">🔍</span>
              </div>
              <h3 className="font-bold text-card-foreground mb-3 font-sans text-lg">Quality Assurance</h3>
              <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                Rigorous quality control processes and certifications to meet international standards
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-secondary">📋</span>
              </div>
              <h3 className="font-bold text-card-foreground mb-3 font-sans text-lg">Documentation Support</h3>
              <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                Complete handling of customs, permits, and regulatory compliance documentation
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-accent">🌐</span>
              </div>
              <h3 className="font-bold text-card-foreground mb-3 font-sans text-lg">Market Intelligence</h3>
              <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                Real-time market data and insights to help you make informed trading decisions
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-accent">💰</span>
              </div>
              <h3 className="font-bold text-card-foreground mb-3 font-sans text-lg">Trade Finance</h3>
              <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                Flexible payment solutions and trade financing options for smooth transactions
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-accent">📞</span>
              </div>
              <h3 className="font-bold text-card-foreground mb-3 font-sans text-lg">24/7 Support</h3>
              <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                Round-the-clock customer support to address any concerns or urgent requirements
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Markets We Serve */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 font-sans">Markets We Serve</h2>
            <p className="text-lg text-muted-foreground font-serif">
              Connecting producers and buyers across key international markets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🇦🇪</span>
              </div>
              <h3 className="font-bold text-card-foreground font-sans text-lg mb-2">Dubai, UAE</h3>
              <p className="text-sm text-muted-foreground font-serif">Major trading hub for Middle East markets</p>
            </div>

            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🇸🇦</span>
              </div>
              <h3 className="font-bold text-card-foreground font-sans text-lg mb-2">Saudi Arabia</h3>
              <p className="text-sm text-muted-foreground font-serif">
                Growing market with high demand for quality produce
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🇨🇳</span>
              </div>
              <h3 className="font-bold text-card-foreground font-sans text-lg mb-2">China</h3>
              <p className="text-sm text-muted-foreground font-serif">
                Largest consumer market with diverse requirements
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🇶🇦</span>
              </div>
              <h3 className="font-bold text-card-foreground font-sans text-lg mb-2">Qatar</h3>
              <p className="text-sm text-muted-foreground font-serif">
                Strategic location with premium market opportunities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 font-sans">
            Ready to Expand Your Business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 font-serif leading-relaxed">
            Let us help you navigate international markets with our comprehensive import and export services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-4">
                Request Quote
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Learn More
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
                className="text-primary-foreground hover:text-primary-foreground transition-colors font-serif"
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
