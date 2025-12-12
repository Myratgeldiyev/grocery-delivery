import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Leaf, Truck, Shield, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <div className="relative h-64 bg-gradient-to-r from-primary via-primary/80 to-accent overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
          <div className="container mx-auto px-4 h-full flex items-center">
            <div className="relative z-10 max-w-3xl">
              <h1 className="text-4xl font-bold text-primary-foreground mb-4 text-balance">About FreshCart</h1>
              <p className="text-lg text-primary-foreground/90 leading-relaxed">
                Your trusted partner for fresh groceries delivered to your doorstep in minutes
              </p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Mission Statement */}
            <Card className="p-8 mb-12">
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At FreshCart, we believe everyone deserves access to fresh, high-quality groceries without the hassle of
                traditional shopping. Founded in 2024, we've made it our mission to revolutionize the way people shop
                for groceries by combining the best of technology with a commitment to quality and sustainability.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We partner with local farmers, trusted suppliers, and artisan producers to bring you the freshest
                products while supporting our community. Our goal is to make grocery shopping effortless, so you can
                spend more time on what matters most.
              </p>
            </Card>

            {/* Values */}
            <h2 className="text-2xl font-bold mb-6">What We Stand For</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Fresh & Quality</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We source only the freshest products from trusted suppliers and local farms, ensuring quality in every
                  order.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Fast Delivery</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Get your groceries delivered to your door in minutes, not hours. We value your time as much as you do.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Trusted Service</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Your satisfaction is our priority. We guarantee safe, secure shopping with reliable customer support.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Community First</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We support local businesses and farmers, helping to build stronger, more sustainable communities.
                </p>
              </Card>
            </div>

            {/* Stats */}
            <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5">
              <h2 className="text-2xl font-bold mb-6 text-center">Our Impact</h2>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">50K+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">200K+</div>
                  <div className="text-sm text-muted-foreground">Orders Delivered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">15 min</div>
                  <div className="text-sm text-muted-foreground">Avg. Delivery Time</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
