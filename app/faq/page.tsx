import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Link from "next/link"

export default function FAQPage() {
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
              <Link
                href="/contact"
                className="text-foreground hover:text-secondary transition-colors font-serif font-semibold"
              >
                Contact
              </Link>
              <Link href="/faq" className="text-secondary font-serif font-semibold">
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
              Frequently Asked <span className="text-secondary">Questions</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif leading-relaxed">
              Find answers to common questions about our import and export services
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* General Questions */}
          <div className="mb-16">
            <h2 className="text-2xl font-black text-foreground mb-8 font-sans">General Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  What types of products does gill234 import and export?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  We specialize in fresh fruits and vegetables, including tropical fruits, citrus fruits, leafy greens,
                  root vegetables, and seasonal produce. Our network spans across premium farms and suppliers worldwide,
                  ensuring quality and freshness in every shipment.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  Which countries do you serve?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  We primarily serve Dubai (UAE), Saudi Arabia, China, and Qatar. Our headquarters is in Dubai, with
                  regional offices in Riyadh, Doha, and Shanghai. We're continuously expanding our reach to serve more
                  markets across the Middle East and Asia.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  How do you ensure product quality and freshness?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  We maintain strict quality control through rigorous supplier vetting, pre-shipment inspections,
                  advanced cold chain logistics, and temperature-controlled transportation. Our team conducts quality
                  checks at every stage from farm to final delivery.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  What certifications do you have?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  We hold international food safety certifications including HACCP, ISO 22000, and organic
                  certifications where applicable. Our facilities and processes comply with international trade
                  regulations and food safety standards of all countries we serve.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Import/Export Process */}
          <div className="mb-16">
            <h2 className="text-2xl font-black text-foreground mb-8 font-sans">Import & Export Process</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="process-1" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  How long does the import/export process take?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  Transit times vary by origin and destination. Typically, shipments from Asia to Middle East take 7-14
                  days, while regional shipments within the Middle East take 2-5 days. We provide detailed timelines for
                  each shipment and real-time tracking updates.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="process-2" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  What documents are required for import/export?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  Required documents include commercial invoices, packing lists, certificates of origin, phytosanitary
                  certificates, and import/export permits. We handle all documentation and customs clearance processes
                  to ensure smooth transactions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="process-3" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  Do you handle customs clearance?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  Yes, we provide complete customs clearance services including documentation preparation, duty
                  calculations, and liaison with customs authorities. Our experienced team ensures compliance with all
                  regulations and minimizes delays.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="process-4" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  What are your minimum order quantities?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  Minimum order quantities vary by product and destination. Generally, we work with container loads
                  (20ft or 40ft) for cost efficiency, but we can accommodate smaller orders through consolidated
                  shipments. Contact us for specific product requirements.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Pricing & Payment */}
          <div className="mb-16">
            <h2 className="text-2xl font-black text-foreground mb-8 font-sans">Pricing & Payment</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="pricing-1" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  How is pricing determined?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  Pricing is based on product type, quantity, origin, destination, seasonality, and current market
                  conditions. We provide transparent quotes including all costs such as transportation, insurance,
                  customs duties, and our service fees.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="pricing-2" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  What payment methods do you accept?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  We accept bank transfers, letters of credit (L/C), and trade finance arrangements. Payment terms are
                  typically 30-50% advance with balance against shipping documents, but we can customize terms based on
                  established business relationships.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="pricing-3" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  Do you offer trade financing?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  Yes, we work with leading banks and financial institutions to provide trade financing solutions
                  including letters of credit, documentary collections, and supply chain financing to facilitate smooth
                  international transactions.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Support & Contact */}
          <div>
            <h2 className="text-2xl font-black text-foreground mb-8 font-sans">Support & Contact</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="support-1" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  How can I track my shipment?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  We provide real-time tracking through our online portal and regular updates via email and SMS. You'll
                  receive tracking numbers and can monitor your shipment's progress from pickup to delivery, including
                  customs clearance status.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="support-2" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  What if there's an issue with my order?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  Our customer service team is available 24/7 to address any concerns. We have established procedures
                  for handling quality issues, delays, or damages, and we work quickly to resolve problems and minimize
                  impact on your business.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="support-3" className="bg-card rounded-lg border border-border px-6">
                <AccordionTrigger className="text-left font-semibold text-card-foreground font-sans hover:no-underline">
                  How do I get started with gill234?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-serif leading-relaxed pt-2">
                  Simply contact us through our website, email, or phone. Our team will discuss your requirements,
                  provide a customized quote, and guide you through the entire process. We offer free consultations for
                  new clients to understand your specific needs.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 font-sans">Still Have Questions?</h2>
          <p className="text-lg text-muted-foreground mb-8 font-serif leading-relaxed">
            Our team is here to help. Get in touch for personalized assistance with your import/export needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-4">
                Contact Us
              </Button>
            </Link>
            <a href="tel:+971501234567">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Call Now
              </Button>
            </a>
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
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-serif"
              >
                Contact
              </Link>
              <Link
                href="/faq"
                className="text-primary-foreground hover:text-primary-foreground transition-colors font-serif"
              >
                FAQ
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
