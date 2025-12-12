"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronRight, Package } from "lucide-react"

const orders = [
  {
    id: "ORD-001",
    date: "January 15, 2024",
    status: "delivered",
    items: 3,
    total: 29.95,
  },
  {
    id: "ORD-002",
    date: "January 20, 2024",
    status: "processing",
    items: 3,
    total: 45.98,
  },
  {
    id: "ORD-003",
    date: "January 25, 2024",
    status: "shipped",
    items: 5,
    total: 78.45,
  },
  {
    id: "ORD-004",
    date: "January 28, 2024",
    status: "cancelled",
    items: 2,
    total: 23.99,
  },
]

const statusColors = {
  delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  processing: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  shipped: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
}

export default function OrdersList() {
  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Package className="w-24 h-24 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-semibold mb-2">No orders yet</h2>
        <p className="text-muted-foreground mb-6">Start shopping to see your orders here</p>
        <Button asChild>
          <Link href="/categories">Browse Products</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Card key={order.id} className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-bold text-lg">{order.id}</h3>
                <Badge className={statusColors[order.status as keyof typeof statusColors]}>{order.status}</Badge>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
                <span>{order.date}</span>
                <span className="hidden sm:inline">•</span>
                <span>{order.items} items</span>
                <span className="hidden sm:inline">•</span>
                <span className="font-semibold text-foreground">${order.total.toFixed(2)}</span>
              </div>
            </div>
            <Button asChild variant="outline" className="sm:w-auto bg-transparent">
              <Link href={`/orders/${order.id}`}>
                View Details
                <ChevronRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
