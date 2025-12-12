"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MapPin, ShoppingBag } from "lucide-react"
import Link from "next/link"

export default function ProfileContent() {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Profile Info */}
      <div className="lg:col-span-2">
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Personal Information</h2>
          <form className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" defaultValue="John" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" defaultValue="Doe" className="mt-1.5" />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue="john.doe@example.com" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" className="mt-1.5" />
            </div>
            <Button type="submit">Save Changes</Button>
          </form>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Change Password</h2>
          <form className="space-y-4">
            <div>
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input id="currentPassword" type="password" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="newPassword">New Password</Label>
              <Input id="newPassword" type="password" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
              <Input id="confirmNewPassword" type="password" className="mt-1.5" />
            </div>
            <Button type="submit">Update Password</Button>
          </form>
        </Card>
      </div>

      {/* Quick Links */}
      <div className="space-y-4">
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <div className="space-y-3">
            <Link href="/orders" className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <div>
                <div className="font-medium">My Orders</div>
                <div className="text-sm text-muted-foreground">View order history</div>
              </div>
            </Link>
            <Link href="/addresses" className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <div className="font-medium">Addresses</div>
                <div className="text-sm text-muted-foreground">Manage delivery addresses</div>
              </div>
            </Link>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-bold mb-2">Account Stats</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Orders</span>
              <span className="font-semibold">24</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Spent</span>
              <span className="font-semibold">$1,234.56</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Member Since</span>
              <span className="font-semibold">Jan 2024</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
