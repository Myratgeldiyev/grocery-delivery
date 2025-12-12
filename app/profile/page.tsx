import Header from "@/components/header"
import Footer from "@/components/footer"
import ProfileContent from "@/components/profile-content"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>
        <ProfileContent />
      </main>
      <Footer />
    </div>
  )
}
