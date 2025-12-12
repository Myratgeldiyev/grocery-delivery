import Header from "@/components/header"
import Footer from "@/components/footer"
import OrdersList from "@/components/orders-list"

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>
        <OrdersList />
      </main>
      <Footer />
    </div>
  )
}
