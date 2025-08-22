"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { MobileNav } from "@/components/mobile-nav"
import Link from "next/link"

export default function HomePage() {
  const [showLanding, setShowLanding] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLanding(false)
    }, 3000) // Increased to 3 seconds for better branding impact

    return () => clearTimeout(timer)
  }, [])

  if (showLanding) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/10 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-black text-primary mb-6 font-sans tracking-tight">gill234</h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-serif mb-8">Premium Import & Export</p>
          <div className="w-32 h-1 bg-secondary mx-auto animate-pulse rounded-full"></div>
        </div>
      </div>
    )
  }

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
              <Link href="/" className="text-secondary font-serif font-semibold">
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
              <Link
                href="/products"
                className="text-foreground hover:text-secondary transition-colors font-serif font-semibold"
              >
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
            {/* Mobile Navigation Component */}
            <MobileNav currentPath="/" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-primary/5 to-secondary/5 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground mb-6 font-sans leading-tight">
              Premium <span className="text-secondary">Import & Export</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto font-serif leading-relaxed">
              Fresh fruits and vegetables from around the world. Serving Dubai, Saudi Arabia, China, and Qatar with
              quality produce and reliable international trade services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-4">
                  View Products
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 font-sans">Our Premium Products</h2>
            <p className="text-lg text-muted-foreground font-serif">Fresh, quality produce sourced globally</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Product Cards */}
            <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <img src="/colorful-vegetables.png" alt="Fresh Vegetables" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-card-foreground mb-2 font-sans text-lg">Fresh Vegetables</h3>
                <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                  Premium quality vegetables from trusted farms worldwide
                </p>
              </div>
            </div>

            <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <img src="/tropical-fruits-still-life.png" alt="Tropical Fruits" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-card-foreground mb-2 font-sans text-lg">Tropical Fruits</h3>
                <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                  Exotic fruits from tropical regions across the globe
                </p>
              </div>
            </div>

            <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <img src="/citrus-fruits-arrangement.png" alt="Citrus Fruits" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-card-foreground mb-2 font-sans text-lg">Citrus Fruits</h3>
                <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                  Fresh citrus from premium orchards and groves
                </p>
              </div>
            </div>

            <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <img src="/organic-leafy-greens.png" alt="Leafy Greens" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-card-foreground mb-2 font-sans text-lg">Leafy Greens</h3>
                <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                  Organic leafy vegetables and fresh herbs
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
              >
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Countries We Serve */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 font-sans">Global Reach</h2>
            <p className="text-lg text-muted-foreground font-serif">
              Serving premium markets across the Middle East and Asia
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                <span className="text-3xl">🇦🇪</span>
              </div>
              <h3 className="font-bold text-foreground font-sans text-lg">Dubai, UAE</h3>
              <p className="text-sm text-muted-foreground font-serif mt-1">Premium market hub</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                <span className="text-3xl">🇸🇦</span>
              </div>
              <h3 className="font-bold text-foreground font-sans text-lg">Saudi Arabia</h3>
              <p className="text-sm text-muted-foreground font-serif mt-1">Growing market</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                <span className="text-3xl">🇨🇳</span>
              </div>
              <h3 className="font-bold text-foreground font-sans text-lg">China</h3>
              <p className="text-sm text-muted-foreground font-serif mt-1">Major trade partner</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                <span className="text-3xl">🇶🇦</span>
              </div>
              <h3 className="font-bold text-foreground font-sans text-lg">Qatar</h3>
              <p className="text-sm text-muted-foreground font-serif mt-1">Strategic location</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 font-sans">Why Choose gill234?</h2>
            <p className="text-lg text-muted-foreground font-serif">Trusted by businesses worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-accent">🌟</span>
              </div>
              <h3 className="font-bold text-foreground mb-2 font-sans text-xl">Premium Quality</h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                Rigorous quality control ensures only the finest produce reaches your market
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-accent">🚚</span>
              </div>
              <h3 className="font-bold text-foreground mb-2 font-sans text-xl">Reliable Logistics</h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                Advanced cold chain management and timely delivery across all regions
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-accent">🤝</span>
              </div>
              <h3 className="font-bold text-foreground mb-2 font-sans text-xl">Trusted Partnership</h3>
              <p className="text-muted-foreground font-serif leading-relaxed">
                Long-term relationships built on transparency and mutual success
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-3xl font-black mb-4 font-sans">gill234</h3>
            <p className="text-primary-foreground/80 mb-8 text-lg font-serif">Premium Import & Export Services</p>

            <div className="flex justify-center space-x-6 mb-8">
              <a
                href="https://wa.me/97466145384"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors group"
                aria-label="WhatsApp"
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                </svg>
              </a>

              <a
                href="mailto:info@gill234.com"
                className="w-12 h-12 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors group"
                aria-label="Email"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </a>

              <a
                href="https://linkedin.com/company/gill234"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-blue-700 hover:bg-blue-800 rounded-full flex items-center justify-center transition-colors group"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/husnain_gill_?igsh=MXVhajZkMW13bDJtZQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-pink-500 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors group"
                aria-label="Instagram"
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.057-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>

            <div className="flex justify-center space-x-8 mb-8">
              <Link
                href="/"
                className="text-primary-foreground hover:text-primary-foreground transition-colors font-serif"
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
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-serif"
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
