"use client"

import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Mail, Phone, MessageCircle } from "lucide-react"

export default function HelpContent() {
  return (
    <div className="space-y-8">
      {/* FAQ Section */}
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>How does delivery work?</AccordionTrigger>
            <AccordionContent>
              We offer fast delivery within 15-30 minutes of placing your order. Simply add items to your cart, proceed
              to checkout, and our delivery partner will bring your groceries straight to your door. Track your order in
              real-time through our app.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger>What is the minimum order amount?</AccordionTrigger>
            <AccordionContent>
              There is no minimum order amount. However, orders under $20 may be subject to a small service fee. We want
              to make grocery shopping accessible for everyone, whether you need a few items or a full cart.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
            <AccordionContent>
              We accept all major credit and debit cards (Visa, Mastercard, American Express), as well as cash on
              delivery. Digital wallets and other payment methods will be added soon for your convenience.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger>Can I schedule a delivery for later?</AccordionTrigger>
            <AccordionContent>
              Yes! During checkout, you can choose to schedule your delivery for a specific time slot that works best
              for you. We offer same-day and next-day delivery options to fit your schedule.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
            <AccordionTrigger>What if I'm not satisfied with my order?</AccordionTrigger>
            <AccordionContent>
              Your satisfaction is our priority. If you're not happy with any item in your order, please contact our
              customer support within 24 hours. We'll arrange a refund or replacement immediately. Check our refund
              policy for more details.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6">
            <AccordionTrigger>How do I track my order?</AccordionTrigger>
            <AccordionContent>
              Once your order is confirmed, you'll receive a tracking link via SMS and email. You can also track your
              order in real-time by visiting the "My Orders" section of your account. You'll see your delivery partner's
              location and estimated arrival time.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7">
            <AccordionTrigger>Are the products fresh and of good quality?</AccordionTrigger>
            <AccordionContent>
              We partner with local farmers and trusted suppliers to ensure all our products meet the highest quality
              standards. Our team carefully selects and inspects each item before delivery. If you ever receive a
              product that doesn't meet your expectations, we'll make it right.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-8">
            <AccordionTrigger>Do you offer organic products?</AccordionTrigger>
            <AccordionContent>
              Yes! We have a wide selection of organic fruits, vegetables, dairy products, and pantry staples. Use our
              filters when browsing to find organic options easily. We're committed to offering healthy, sustainable
              choices for our customers.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Card>

      {/* Delivery Information */}
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-4">Delivery Information</h2>
        <div className="space-y-4 text-muted-foreground">
          <div>
            <h3 className="font-semibold text-foreground mb-2">Delivery Hours</h3>
            <p className="text-sm">We deliver 7 days a week from 7:00 AM to 11:00 PM.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">Delivery Areas</h3>
            <p className="text-sm">
              We currently serve the Greater New York area. Enter your ZIP code during checkout to confirm we deliver to
              your location. We're constantly expanding to new areas!
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">Delivery Fee</h3>
            <p className="text-sm">Standard delivery fee is $2.99. Free delivery on orders over $50.</p>
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <p className="text-muted-foreground mb-6">Still have questions? We're here to help!</p>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm mb-1">Email</div>
              <a href="mailto:support@freshcart.com" className="text-sm text-primary hover:underline">
                support@freshcart.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm mb-1">Phone</div>
              <a href="tel:+15551234567" className="text-sm text-primary hover:underline">
                +1 (555) 123-4567
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MessageCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm mb-1">Live Chat</div>
              <button className="text-sm text-primary hover:underline">Start a chat</button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
