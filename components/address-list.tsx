"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, MapPin, Pencil, Trash2 } from "lucide-react"
import { useState } from "react"

interface Address {
  id: string
  name: string
  address: string
  city: string
  zipCode: string
  phone: string
  isDefault: boolean
}

export default function AddressList() {
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: "1",
      name: "Home",
      address: "123 Main Street",
      city: "New York",
      zipCode: "10001",
      phone: "+1 (555) 123-4567",
      isDefault: true,
    },
    {
      id: "2",
      name: "Office",
      address: "456 Business Ave",
      city: "New York",
      zipCode: "10002",
      phone: "+1 (555) 987-6543",
      isDefault: false,
    },
  ])

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this address?")) {
      setAddresses(addresses.filter((addr) => addr.id !== id))
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {/* Add New Address Card */}
      <Card className="p-6 border-dashed border-2 hover:border-primary transition-colors cursor-pointer flex flex-col items-center justify-center min-h-[200px]">
        <Plus className="w-12 h-12 text-muted-foreground mb-3" />
        <h3 className="font-semibold mb-1">Add New Address</h3>
        <p className="text-sm text-muted-foreground text-center">Add a delivery address for faster checkout</p>
      </Card>

      {/* Existing Addresses */}
      {addresses.map((address) => (
        <Card key={address.id} className="p-6 relative">
          {address.isDefault && (
            <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Default</Badge>
          )}

          <div className="flex items-start gap-3 mb-4">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-lg mb-1">{address.name}</h3>
              <p className="text-muted-foreground text-sm">
                {address.address}
                <br />
                {address.city}, {address.zipCode}
                <br />
                {address.phone}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              <Pencil className="w-3 h-3 mr-2" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 text-destructive hover:text-destructive bg-transparent"
              onClick={() => handleDelete(address.id)}
            >
              <Trash2 className="w-3 h-3 mr-2" />
              Delete
            </Button>
          </div>

          {!address.isDefault && (
            <Button variant="ghost" size="sm" className="w-full mt-2">
              Set as Default
            </Button>
          )}
        </Card>
      ))}
    </div>
  )
}
