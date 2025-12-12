"use client"

import { Card } from "@/components/ui/card"
import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const promotions = [
  {
    id: 1,
    title: "50% Off Fresh Produce",
    description: "Get half off on all fresh fruits and vegetables",
    badge: "Limited Time",
  },
  {
    id: 2,
    title: "Free Delivery on Orders Over $30",
    description: "No minimum order required for premium members",
    badge: "New",
  },
  {
    id: 3,
    title: "Buy 2 Get 1 Free",
    description: "On selected snacks and beverages",
    badge: "Popular",
  },
  {
    id: 4,
    title: "Flash Sale: Dairy Products",
    description: "Up to 40% off on milk, cheese, and yogurt",
    badge: "Ending Soon",
  },
]

export default function PromotionSlider() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">Special Offers</h2>
          <div className="hidden md:flex gap-2">
            <Button variant="outline" size="icon" onClick={() => scroll("left")} className="h-10 w-10">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => scroll("right")} className="h-10 w-10">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {promotions.map((promo) => (
            <Card
              key={promo.id}
              className="min-w-[280px] md:min-w-[320px] snap-start cursor-pointer border-2 transition-all hover:border-primary hover:shadow-lg group"
            >
              <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 h-full">
                <div className="flex flex-col gap-3 h-full">
                  <span className="inline-flex w-fit items-center rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                    {promo.badge}
                  </span>
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors text-balance">
                    {promo.title}
                  </h3>
                  <p className="text-sm text-muted-foreground text-balance">{promo.description}</p>
                  <button className="mt-auto text-sm font-semibold text-primary hover:underline text-left">
                    Learn more →
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
