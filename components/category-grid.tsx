"use client"

import { Apple, Cookie, Coffee, Egg, Sparkles, Home } from "lucide-react"
import { Card } from "@/components/ui/card"

const categories = [
  {
    id: 1,
    name: "Fruits & Vegetables",
    icon: Apple,
    color: "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
  },
  {
    id: 2,
    name: "Snacks",
    icon: Cookie,
    color: "bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
  },
  {
    id: 3,
    name: "Drinks",
    icon: Coffee,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
  },
  {
    id: 4,
    name: "Dairy & Breakfast",
    icon: Egg,
    color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
  },
  {
    id: 5,
    name: "Cleaning",
    icon: Sparkles,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
  },
  {
    id: 6,
    name: "Home Essentials",
    icon: Home,
    color: "bg-pink-100 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400",
  },
]

export default function CategoryGrid() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="container px-4">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl mb-8 text-balance">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.id}
                className="group cursor-pointer border-2 transition-all hover:border-primary hover:shadow-lg hover:scale-105 duration-200"
              >
                <div className="flex flex-col items-center justify-center p-6 text-center gap-4">
                  <div className={`rounded-full p-4 ${category.color} transition-transform group-hover:scale-110`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-sm md:text-base text-balance">{category.name}</h3>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
