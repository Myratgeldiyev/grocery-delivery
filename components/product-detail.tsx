"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Minus, Plus, ShoppingCart, Star } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  unit?: string
  discount?: number
  description?: string
}

export default function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1)
  }

  const handleIncrease = () => {
    setQuantity(quantity + 1)
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 mb-12">
      {/* Product Image */}
      <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
        <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
        {product.discount && (
          <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">
            -{product.discount}%
          </Badge>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold mb-2 text-balance">{product.name}</h1>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">(4.8 / 127 reviews)</span>
        </div>

        <div className="flex items-baseline gap-3 mb-6">
          <span className="text-4xl font-bold text-primary">${product.price.toFixed(2)}</span>
          {product.unit && <span className="text-muted-foreground">/ {product.unit}</span>}
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed">
          {product.description ||
            "Fresh and high-quality product delivered straight to your door. Perfect for daily cooking and healthy meals."}
        </p>

        {/* Quantity Selector */}
        <div className="flex items-center gap-4 mb-6">
          <span className="font-semibold">Quantity:</span>
          <div className="flex items-center gap-2 border border-border rounded-lg">
            <Button variant="ghost" size="icon" onClick={handleDecrease} className="h-10 w-10">
              <Minus className="w-4 h-4" />
            </Button>
            <span className="w-12 text-center font-semibold">{quantity}</span>
            <Button variant="ghost" size="icon" onClick={handleIncrease} className="h-10 w-10">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button size="lg" className="w-full mb-6">
          <ShoppingCart className="w-5 h-5 mr-2" />
          Add to Cart - ${(product.price * quantity).toFixed(2)}
        </Button>

        {/* Product Details */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Product Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Category:</span>
              <span className="font-medium">Fresh Produce</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Storage:</span>
              <span className="font-medium">Keep refrigerated</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Origin:</span>
              <span className="font-medium">Local Farm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shelf Life:</span>
              <span className="font-medium">5-7 days</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
