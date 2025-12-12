import ProductCard from "@/components/product-card"
import { products } from "@/lib/data"

export default function RelatedProducts({
  currentProductId,
  category,
}: {
  currentProductId: string
  category: string
}) {
  const relatedProducts = products.filter((p) => p.category === category && p.id !== currentProductId).slice(0, 5)

  if (relatedProducts.length === 0) return null

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-6">Related Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
