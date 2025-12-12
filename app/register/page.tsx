import Link from "next/link"
import RegisterForm from "@/components/register-form"
import { ShoppingBag } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-primary mb-2">
            <ShoppingBag className="w-8 h-8" />
            <span className="text-2xl font-bold">FreshCart</span>
          </Link>
          <h1 className="text-3xl font-bold mt-4 mb-2">Create Account</h1>
          <p className="text-muted-foreground">Join us and start shopping fresh groceries</p>
        </div>

        <RegisterForm />

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
