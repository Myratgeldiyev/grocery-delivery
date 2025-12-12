import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductCard from "@/components/product-card"
import { categories, products } from "@/lib/data"
import { notFound } from "next/navigation"
import CategoryFilters from "@/components/category-filters"

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)

  if (!category) {
    notFound()
  }

  const categoryProducts = products.filter((p) => p.category === category.id)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Category Banner */}
        <div className="relative h-48 bg-gradient-to-r from-primary via-primary/80 to-accent overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
          <div className="container mx-auto px-4 h-full flex items-center">
            <div className="relative z-10">
              <div className="text-6xl mb-3">{category.icon}</div>
              <h1 className="text-4xl font-bold text-primary-foreground mb-2 text-balance">{category.name}</h1>
              <p className="text-primary-foreground/90">{category.count} products available</p>
            </div>
          </div>
        </div>

        {/* Filters & Products */}
        <div className="container mx-auto px-4 py-8">
          <CategoryFilters />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
