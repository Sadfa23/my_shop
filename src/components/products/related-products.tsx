import { ProductCard } from "./product-card"

const mockRelatedProducts = [
  {
    id: 5,
    name: "Wireless Earbuds Pro",
    brand: "AudioTech",
    product_variants: [{ id: 5, price: 149.99, color: "White", size: "One Size" }],
    product_media: [{ url: "/placeholder.svg?height=300&width=300&text=Earbuds", alt_text: "Wireless Earbuds Pro" }],
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    brand: "SoundWave",
    product_variants: [{ id: 6, price: 79.99, color: "Blue", size: "One Size" }],
    product_media: [{ url: "/placeholder.svg?height=300&width=300&text=Speaker", alt_text: "Bluetooth Speaker" }],
  },
  {
    id: 7,
    name: "Gaming Headset",
    brand: "GameTech",
    product_variants: [{ id: 7, price: 199.99, color: "Black", size: "One Size" }],
    product_media: [{ url: "/placeholder.svg?height=300&width=300&text=Gaming+Headset", alt_text: "Gaming Headset" }],
  },
  {
    id: 8,
    name: "Noise Cancelling Headphones",
    brand: "AudioTech",
    product_variants: [{ id: 8, price: 349.99, color: "Silver", size: "One Size" }],
    product_media: [
      { url: "/placeholder.svg?height=300&width=300&text=NC+Headphones", alt_text: "Noise Cancelling Headphones" },
    ],
  },
]

export function RelatedProducts({ categoryId, currentProductId }: { categoryId: number; currentProductId: number }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">You Might Also Like</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockRelatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
