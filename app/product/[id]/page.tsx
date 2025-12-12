import Header from "@/components/header"
import Footer from "@/components/footer"
import { products } from "@/lib/data"
import { notFound } from "next/navigation"
import ProductDetail from "@/components/product-detail"
import RelatedProducts from "@/components/related-products"

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <ProductDetail product={product} />
        <RelatedProducts currentProductId={product.id} category={product.category} />
      </main>
      <Footer />
    </div>
  )
}
