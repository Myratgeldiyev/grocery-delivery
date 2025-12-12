import Header from "@/components/header"
import Footer from "@/components/footer"
import { categories } from "@/lib/data"
import Link from "next/link"

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2 text-balance">All Categories</h1>
        <p className="text-muted-foreground mb-8">Browse through our wide selection of product categories</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className="group relative overflow-hidden rounded-lg border border-border bg-card hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </span>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} products</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
