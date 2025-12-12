import Header from "@/components/header"
import Hero from "@/components/hero"
import CategoryGrid from "@/components/category-grid"
import PromotionSlider from "@/components/promotion-slider"
import ProductList from "@/components/product-list"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <CategoryGrid />
        <PromotionSlider />
        <ProductList />
      </main>
      <Footer />
    </div>
  )
}
