import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Calendar, User, ArrowRight, TrendingUp, Globe, Truck } from "lucide-react"

export default function BlogPage() {
  const featuredPosts = [
    {
      id: 1,
      title: "Global Fruit Trade Trends: What to Expect in 2024",
      excerpt:
        "Discover the latest trends shaping the international fruit trade market, from sustainable farming practices to emerging consumer preferences.",
      image: "/tropical-fruits-still-life.png",
      category: "Market Insights",
      date: "December 15, 2024",
      author: "Gill234 Team",
      featured: true,
    },
    {
      id: 2,
      title: "Quality Control in Vegetable Export: Best Practices",
      excerpt:
        "Learn about the essential quality control measures that ensure fresh vegetables maintain their quality during international shipping.",
      image: "/colorful-vegetables.png",
      category: "Quality Control",
      date: "December 12, 2024",
      author: "Quality Team",
      featured: true,
    },
  ]

  const recentPosts = [
    {
      id: 3,
      title: "Navigating Import Regulations in the Middle East",
      excerpt:
        "A comprehensive guide to understanding import requirements across Dubai, Saudi Arabia, and Qatar markets.",
      image: "/organic-leafy-greens.png",
      category: "Regulations",
      date: "December 10, 2024",
      author: "Compliance Team",
    },
    {
      id: 4,
      title: "Seasonal Produce Calendar: Planning Your Imports",
      excerpt: "Optimize your import strategy with our detailed seasonal availability guide for fruits and vegetables.",
      image: "/citrus-fruits-arrangement.png",
      category: "Planning",
      date: "December 8, 2024",
      author: "Sourcing Team",
    },
    {
      id: 5,
      title: "Cold Chain Management: Preserving Freshness",
      excerpt:
        "Essential techniques for maintaining optimal temperature and humidity during long-distance transportation.",
      image: "/mixed-berries-collection.png",
      category: "Logistics",
      date: "December 5, 2024",
      author: "Logistics Team",
    },
    {
      id: 6,
      title: "Building Strong Supplier Relationships in Asia",
      excerpt:
        "Tips for establishing and maintaining productive partnerships with fruit and vegetable suppliers across China and Southeast Asia.",
      image: "/exotic-vegetables-asian.png",
      category: "Partnerships",
      date: "December 3, 2024",
      author: "Procurement Team",
    },
  ]

  const categories = [
    { name: "Market Insights", count: 12, icon: TrendingUp },
    { name: "Quality Control", count: 8, icon: Globe },
    { name: "Logistics", count: 15, icon: Truck },
    { name: "Regulations", count: 6, icon: Globe },
    { name: "Planning", count: 9, icon: TrendingUp },
    { name: "Partnerships", count: 4, icon: Globe },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-sans font-black">
              gill234
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
              <Link href="/about" className="hover:text-accent transition-colors">
                About Us
              </Link>
              <Link href="/services" className="hover:text-accent transition-colors">
                Services
              </Link>
              <Link href="/products" className="hover:text-accent transition-colors">
                Products
              </Link>
              <Link href="/blog" className="text-accent font-medium">
                Blog
              </Link>
              <Link href="/contact" className="hover:text-accent transition-colors">
                Contact
              </Link>
              <Link href="/faq" className="hover:text-accent transition-colors">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-sans font-black mb-6">Industry Insights & Updates</h1>
          <p className="text-xl font-serif max-w-3xl mx-auto mb-8 opacity-90">
            Stay informed with the latest trends, best practices, and expert insights in the global fruit and vegetable
            trade industry.
          </p>
          <div className="max-w-md mx-auto relative">
            <Input
              placeholder="Search articles..."
              className="pl-12 py-3 text-lg bg-white/10 border-white/20 text-white placeholder:text-white/70"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70 w-5 h-5" />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Featured Posts */}
            <section className="mb-16">
              <h2 className="text-3xl font-sans font-black text-foreground mb-8">Featured Articles</h2>
              <div className="space-y-8">
                {featuredPosts.map((post) => (
                  <Card
                    key={post.id}
                    className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-card"
                  >
                    <div className="md:flex">
                      <div className="md:w-1/2">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-64 md:h-full object-cover"
                        />
                      </div>
                      <div className="md:w-1/2 p-8">
                        <div className="flex items-center gap-4 mb-4">
                          <Badge variant="secondary" className="bg-accent text-accent-foreground">
                            {post.category}
                          </Badge>
                          <div className="flex items-center text-muted-foreground text-sm">
                            <Calendar className="w-4 h-4 mr-1" />
                            {post.date}
                          </div>
                        </div>
                        <CardHeader className="p-0 mb-4">
                          <CardTitle className="text-2xl font-sans font-black text-foreground leading-tight">
                            {post.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                          <p className="text-muted-foreground font-serif mb-6 leading-relaxed">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-sm text-muted-foreground">
                              <User className="w-4 h-4 mr-1" />
                              {post.author}
                            </div>
                            <Button variant="outline" className="group bg-transparent">
                              Read More
                              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                          </div>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Recent Posts Grid */}
            <section>
              <h2 className="text-3xl font-sans font-black text-foreground mb-8">Recent Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recentPosts.map((post) => (
                  <Card
                    key={post.id}
                    className="overflow-hidden hover:shadow-lg transition-all duration-300 border-0 bg-card group"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">{post.category}</Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center text-muted-foreground text-sm mb-3">
                        <Calendar className="w-4 h-4 mr-1" />
                        {post.date}
                      </div>
                      <CardTitle className="text-xl font-sans font-black text-foreground mb-3 leading-tight">
                        {post.title}
                      </CardTitle>
                      <p className="text-muted-foreground font-serif mb-4 leading-relaxed">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <User className="w-4 h-4 mr-1" />
                          {post.author}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-accent hover:text-accent-foreground hover:bg-accent"
                        >
                          Read More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Categories */}
            <Card className="border-0 bg-card">
              <CardHeader>
                <CardTitle className="text-xl font-sans font-black text-foreground">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {categories.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <div
                      key={category.name}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center">
                        <IconComponent className="w-5 h-5 text-accent mr-3" />
                        <span className="font-serif text-foreground group-hover:text-accent transition-colors">
                          {category.name}
                        </span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {category.count}
                      </Badge>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="border-0 bg-gradient-to-br from-accent to-secondary text-accent-foreground">
              <CardContent className="p-6">
                <h3 className="text-xl font-sans font-black mb-3">Stay Updated</h3>
                <p className="font-serif mb-4 opacity-90">
                  Get the latest industry insights delivered to your inbox weekly.
                </p>
                <div className="space-y-3">
                  <Input
                    placeholder="Your email address"
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                  />
                  <Button className="w-full bg-white text-accent hover:bg-white/90">Subscribe Now</Button>
                </div>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card className="border-0 bg-card">
              <CardHeader>
                <CardTitle className="text-xl font-sans font-black text-foreground">Popular Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Import",
                    "Export",
                    "Quality Control",
                    "Logistics",
                    "Fresh Produce",
                    "Cold Chain",
                    "Regulations",
                    "Market Trends",
                    "Sustainability",
                    "Organic",
                  ].map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-sans font-black mb-4">gill234</h3>
              <p className="font-serif opacity-80">Your trusted partner in global fruit and vegetable trade.</p>
            </div>
            <div>
              <h4 className="font-sans font-bold mb-4">Quick Links</h4>
              <div className="space-y-2 font-serif">
                <Link href="/" className="block hover:text-accent transition-colors">
                  Home
                </Link>
                <Link href="/about" className="block hover:text-accent transition-colors">
                  About Us
                </Link>
                <Link href="/services" className="block hover:text-accent transition-colors">
                  Services
                </Link>
                <Link href="/products" className="block hover:text-accent transition-colors">
                  Products
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-sans font-bold mb-4">Resources</h4>
              <div className="space-y-2 font-serif">
                <Link href="/blog" className="block hover:text-accent transition-colors">
                  Blog
                </Link>
                <Link href="/faq" className="block hover:text-accent transition-colors">
                  FAQ
                </Link>
                <Link href="/contact" className="block hover:text-accent transition-colors">
                  Contact
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-sans font-bold mb-4">Markets</h4>
              <div className="space-y-2 font-serif opacity-80">
                <p>Dubai, UAE</p>
                <p>Saudi Arabia</p>
                <p>China</p>
                <p>Qatar</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center font-serif opacity-60">
            <p>&copy; 2024 gill234. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
