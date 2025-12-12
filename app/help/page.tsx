import Header from "@/components/header"
import Footer from "@/components/footer"
import HelpContent from "@/components/help-content"

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-balance">Help Center</h1>
          <p className="text-muted-foreground mb-8">Find answers to commonly asked questions</p>
          <HelpContent />
        </div>
      </main>
      <Footer />
    </div>
  )
}
