"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Heart } from "lucide-react"
import { useCart } from "@/components/providers/cart-provider"

interface ProductCardProps {
  product: {
    id: number
    name: string
    brand: string
    product_variants: Array<{
      id: number
      price: number
      color: string
      size: string
    }>
    product_media: Array<{
      url: string
      alt_text: string
    }>
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const variant = product.product_variants[0]
  const image = product.product_media[0]

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: variant.id,
      name: product.name,
      price: variant.price,
      image: image.url,
      variant: `${variant.color} - ${variant.size}`,
      quantity: 1,
    })
  }

  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <CardContent className="p-0">
        <Link href={`/products/${product.id}`}>
          <div className="relative overflow-hidden rounded-t-lg">
            <Image
              src={image.url || "/placeholder.svg"}
              alt={image.alt_text}
              width={300}
              height={300}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <Button
              size="icon"
              variant="secondary"
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => {
                e.preventDefault()
                // Handle wishlist
              }}
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </Link>

        <div className="p-4">
          <Badge variant="secondary" className="mb-2">
            {product.brand}
          </Badge>
          <Link href={`/products/${product.id}`}>
            <h3 className="font-semibold text-gray-900 mb-2 hover:text-purple-600 transition-colors">{product.name}</h3>
          </Link>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-gray-900">${variant.price.toFixed(2)}</span>
            <Button size="sm" onClick={handleAddToCart} className="gap-2">
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
