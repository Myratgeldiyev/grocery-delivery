"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

interface Product {
  id: number
  name: string
  price: number
  unit: string
  image: string
}

export default function ProductCard({ product }: { product: Product }) {
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)
    setTimeout(() => setIsAdding(false), 600)
  }

  return (
    <Card className="group overflow-hidden border-2 transition-all hover:border-primary hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform group-hover:scale-110 duration-300"
        />
      </div>
      <div className="p-4 flex flex-col gap-3">
        <h3 className="font-semibold text-sm md:text-base line-clamp-2 text-balance">{product.name}</h3>
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
            <span className="text-xs text-muted-foreground">per {product.unit}</span>
          </div>
          <Button size="icon" onClick={handleAddToCart} disabled={isAdding} className="h-9 w-9 rounded-full shrink-0">
            <Plus className={`h-4 w-4 transition-transform ${isAdding ? "scale-0" : "scale-100"}`} />
          </Button>
        </div>
      </div>
    </Card>
  )
}
