import Header from "@/components/header"
import Footer from "@/components/footer"
import OrderDetailContent from "@/components/order-detail-content"
import { notFound } from "next/navigation"

const orders = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    status: "delivered",
    total: 29.95,
    items: [
      { name: "Fresh Organic Tomatoes", quantity: 2, price: 3.99 },
      { name: "Premium Beef Steak", quantity: 1, price: 12.99 },
      { name: "Artisan Sourdough Bread", quantity: 1, price: 5.99 },
    ],
    address: "123 Main Street, New York, NY 10001",
  },
  {
    id: "ORD-002",
    date: "2024-01-20",
    status: "processing",
    total: 45.98,
    items: [
      { name: "Whole Milk", quantity: 2, price: 4.49 },
      { name: "Organic Quinoa", quantity: 1, price: 7.99 },
      { name: "Fresh Orange Juice", quantity: 1, price: 6.99 },
    ],
    address: "123 Main Street, New York, NY 10001",
  },
]

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const order = orders.find((o) => o.id === id)

  if (!order) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <OrderDetailContent order={order} />
      </main>
      <Footer />
    </div>
  )
}
