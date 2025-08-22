import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"

export default function ContactPage() {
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
              <Link href="/contact" className="text-secondary font-serif font-semibold">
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
              Contact <span className="text-secondary">gill234</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif leading-relaxed">
              Ready to start your import/export journey? Get in touch with our team for personalized solutions
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-card rounded-xl p-8 shadow-sm border border-border">
              <h2 className="text-2xl font-black text-card-foreground mb-6 font-sans">Send Us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-semibold text-card-foreground mb-2 font-serif"
                    >
                      First Name
                    </label>
                    <Input id="firstName" type="text" placeholder="Enter your first name" className="w-full" />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-semibold text-card-foreground mb-2 font-serif"
                    >
                      Last Name
                    </label>
                    <Input id="lastName" type="text" placeholder="Enter your last name" className="w-full" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-card-foreground mb-2 font-serif">
                    Email Address
                  </label>
                  <Input id="email" type="email" placeholder="Enter your email address" className="w-full" />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-card-foreground mb-2 font-serif">
                    Company Name
                  </label>
                  <Input id="company" type="text" placeholder="Enter your company name" className="w-full" />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-card-foreground mb-2 font-serif">
                    Service Interest
                  </label>
                  <select className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground font-serif">
                    <option value="">Select a service</option>
                    <option value="import">Import Services</option>
                    <option value="export">Export Services</option>
                    <option value="both">Both Import & Export</option>
                    <option value="consultation">Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-card-foreground mb-2 font-serif">
                    Message
                  </label>
                  <Textarea id="message" placeholder="Tell us about your requirements..." rows={5} className="w-full" />
                </div>

                <Button type="submit" size="lg" className="w-full bg-secondary hover:bg-secondary/90">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-black text-foreground mb-6 font-sans">Get In Touch</h2>
                <p className="text-muted-foreground font-serif leading-relaxed mb-8">
                  Our team is ready to help you with all your import and export needs. Reach out to us through any of
                  the channels below.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-6">
                <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xl text-secondary">📧</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-card-foreground mb-1 font-sans">Email Us</h3>
                      <p className="text-muted-foreground font-serif text-sm mb-2">Send us an email anytime</p>
                      <a
                        href="mailto:info@gill234.com"
                        className="text-secondary hover:text-secondary/80 font-serif font-semibold"
                      >
                        info@gill234.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xl text-secondary">📞</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-card-foreground mb-1 font-sans">Call Us</h3>
                      <p className="text-muted-foreground font-serif text-sm mb-2">
                        Available 24/7 for urgent inquiries
                      </p>
                      <a
                        href="tel:+971501234567"
                        className="text-secondary hover:text-secondary/80 font-serif font-semibold"
                      >
                        +971 50 123 4567
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xl text-secondary">💬</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-card-foreground mb-1 font-sans">WhatsApp</h3>
                      <p className="text-muted-foreground font-serif text-sm mb-2">Quick responses via WhatsApp</p>
                      <a
                        href="https://wa.me/971501234567"
                        className="text-secondary hover:text-secondary/80 font-serif font-semibold"
                      >
                        +971 50 123 4567
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Locations */}
              <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                <h3 className="font-bold text-card-foreground mb-4 font-sans text-lg">Our Offices</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-card-foreground font-sans">Dubai Headquarters</h4>
                    <p className="text-muted-foreground font-serif text-sm">
                      Business Bay, Dubai, UAE
                      <br />
                      P.O. Box 12345
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-card-foreground font-sans">Regional Offices</h4>
                    <p className="text-muted-foreground font-serif text-sm">
                      Riyadh, Saudi Arabia
                      <br />
                      Doha, Qatar
                      <br />
                      Shanghai, China
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-foreground mb-4 font-sans">Business Hours</h2>
            <p className="text-lg text-muted-foreground font-serif">We're here when you need us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center">
              <h3 className="font-bold text-card-foreground mb-4 font-sans text-lg">Regular Hours</h3>
              <div className="space-y-2 text-muted-foreground font-serif">
                <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                <p>Saturday: 9:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center">
              <h3 className="font-bold text-card-foreground mb-4 font-sans text-lg">Emergency Support</h3>
              <div className="space-y-2 text-muted-foreground font-serif">
                <p>24/7 Emergency Line</p>
                <p>For urgent shipments</p>
                <p className="text-secondary font-semibold">+971 50 999 8888</p>
              </div>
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
                href="/contact"
                className="text-primary-foreground hover:text-primary-foreground transition-colors font-serif"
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
