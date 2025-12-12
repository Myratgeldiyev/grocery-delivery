import ProductCard from "@/components/product-card"

const products = [
  {
    id: 1,
    name: "Fresh Organic Apples",
    price: 3.99,
    unit: "lb",
    image: "/fresh-red-apples.png",
  },
  {
    id: 2,
    name: "Whole Milk",
    price: 4.49,
    unit: "gallon",
    image: "/milk-carton.png",
  },
  {
    id: 3,
    name: "Sliced Bread",
    price: 2.99,
    unit: "loaf",
    image: "/sliced-bread.jpg",
  },
  {
    id: 4,
    name: "Greek Yogurt",
    price: 5.99,
    unit: "32 oz",
    image: "/greek-yogurt-bowl.png",
  },
  {
    id: 5,
    name: "Orange Juice",
    price: 6.49,
    unit: "64 oz",
    image: "/glass-of-orange-juice.png",
  },
  {
    id: 6,
    name: "Potato Chips",
    price: 3.49,
    unit: "bag",
    image: "/crispy-potato-chips.png",
  },
  {
    id: 7,
    name: "Fresh Bananas",
    price: 0.59,
    unit: "lb",
    image: "/yellow-bananas.jpg",
  },
  {
    id: 8,
    name: "Chocolate Cookies",
    price: 4.29,
    unit: "pack",
    image: "/chocolate-chip-cookies.png",
  },
]

export default function ProductList() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="container px-4">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl mb-8">Popular Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
