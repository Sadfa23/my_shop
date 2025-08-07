"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react"
import { useCart } from "@/components/providers/cart-provider"

interface ProductDetailProps {
  product: {
    id: number
    name: string
    description: string
    brand: string
    product_variants: Array<{
      id: number
      price: number
      color: string
      size: string
      inventory?: { quantity: number; in_stock: boolean }
    }>
    product_media: Array<{
      url: string
      alt_text: string
    }>
    product_attributes: Array<{
      features: string
      care_instructions: string
      material: string
    }>
  }
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedVariant, setSelectedVariant] = useState(product.product_variants[0])
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem({
      id: selectedVariant.id,
      name: product.name,
      price: selectedVariant.price,
      image: product.product_media[0].url,
      variant: `${selectedVariant.color} - ${selectedVariant.size}`,
      quantity,
    })
  }

  const colors = [...new Set(product.product_variants.map((v) => v.color))]
  const sizes = [...new Set(product.product_variants.map((v) => v.size))]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Product Images */}
      <div className="space-y-4">
        <div className="aspect-square relative overflow-hidden rounded-lg">
          <Image
            src={product.product_media[selectedImage]?.url || product.product_media[0].url}
            alt={product.product_media[selectedImage]?.alt_text || product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-4 gap-4">
          {product.product_media.map((media, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`aspect-square relative overflow-hidden rounded-lg border-2 ${
                selectedImage === index ? "border-purple-600" : "border-gray-200"
              }`}
            >
              <Image src={media.url || "/placeholder.svg"} alt={media.alt_text} fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <Badge variant="secondary" className="mb-2">
            {product.brand}
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-gray-600">(4.8) • 124 reviews</span>
          </div>
          <p className="text-4xl font-bold text-gray-900">${selectedVariant.price.toFixed(2)}</p>
        </div>

        <p className="text-gray-600 text-lg">{product.description}</p>

        {/* Color Selection */}
        <div>
          <h3 className="font-semibold mb-3">Color</h3>
          <div className="flex gap-2">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => {
                  const variant = product.product_variants.find((v) => v.color === color)
                  if (variant) setSelectedVariant(variant)
                }}
                className={`px-4 py-2 border rounded-md ${
                  selectedVariant.color === color
                    ? "border-purple-600 bg-purple-50 text-purple-600"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div>
          <h3 className="font-semibold mb-3">Size</h3>
          <div className="flex gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => {
                  const variant = product.product_variants.find(
                    (v) => v.size === size && v.color === selectedVariant.color,
                  )
                  if (variant) setSelectedVariant(variant)
                }}
                className={`px-4 py-2 border rounded-md ${
                  selectedVariant.size === size
                    ? "border-purple-600 bg-purple-50 text-purple-600"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div>
          <h3 className="font-semibold mb-3">Quantity</h3>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-3 py-1 border rounded-md hover:bg-gray-50"
            >
              -
            </button>
            <span className="px-4 py-1 border rounded-md">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-1 border rounded-md hover:bg-gray-50">
              +
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button size="lg" className="flex-1" onClick={handleAddToCart}>
            <ShoppingCart className="h-5 w-5 mr-2" />
            Add to Cart
          </Button>
          <Button size="lg" variant="outline">
            <Heart className="h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 pt-6 border-t">
          <div className="text-center">
            <Truck className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <p className="text-sm font-medium">Free Shipping</p>
            <p className="text-xs text-gray-600">On orders over $100</p>
          </div>
          <div className="text-center">
            <Shield className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <p className="text-sm font-medium">2 Year Warranty</p>
            <p className="text-xs text-gray-600">Full coverage</p>
          </div>
          <div className="text-center">
            <RotateCcw className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <p className="text-sm font-medium">30 Day Returns</p>
            <p className="text-xs text-gray-600">No questions asked</p>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="care">Care</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p>
                    <strong>Features:</strong> {product.product_attributes[0]?.features}
                  </p>
                  <p>
                    <strong>Material:</strong> {product.product_attributes[0]?.material}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="care" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <p>{product.product_attributes[0]?.care_instructions}</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="shipping" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p>• Free standard shipping on orders over $100</p>
                  <p>• Express shipping available for $15</p>
                  <p>• International shipping available</p>
                  <p>• Orders processed within 1-2 business days</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
