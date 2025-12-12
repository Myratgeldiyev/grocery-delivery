import Header from "@/components/header"
import Footer from "@/components/footer"
import AddressList from "@/components/address-list"

export default function AddressesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Addresses</h1>
        <AddressList />
      </main>
      <Footer />
    </div>
  )
}
