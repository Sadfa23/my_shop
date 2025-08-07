import { ProductDetail } from "@/components/products/product-detail"
import { ProductReviews } from "@/components/products/product-reviews"
import { RelatedProducts } from "@/components/products/related-products"
import { notFound } from "next/navigation"

async function getProduct(id: string) {
  // In a real app, this would fetch from your database
  const mockProduct = {
    id: Number.parseInt(id),
    name: "Premium Wireless Headphones",
    description:
      "Experience crystal-clear audio with our premium wireless headphones featuring active noise cancellation and 30-hour battery life.",
    brand: "AudioTech",
    category_id: 1,
    sub_category_id: 1,
    created_at: new Date(),
    product_variants: [
      {
        id: 1,
        product_id: Number.parseInt(id),
        size: "One Size",
        color: "Black",
        sku: "AT-WH-001-BK",
        price: 299.99,
        inventory: { quantity: 50, in_stock: true },
      },
      {
        id: 2,
        product_id: Number.parseInt(id),
        size: "One Size",
        color: "White",
        sku: "AT-WH-001-WH",
        price: 299.99,
        inventory: { quantity: 30, in_stock: true },
      },
    ],
    product_media: [
      {
        id: 1,
        product_id: Number.parseInt(id),
        media_type: "image",
        url: "/placeholder.svg?height=600&width=600&text=Headphones+Black",
        alt_text: "Premium Wireless Headphones - Black",
      },
      {
        id: 2,
        product_id: Number.parseInt(id),
        media_type: "image",
        url: "/placeholder.svg?height=600&width=600&text=Headphones+White",
        alt_text: "Premium Wireless Headphones - White",
      },
    ],
    product_attributes: [
      {
        id: 1,
        product_id: Number.parseInt(id),
        features: "Active Noise Cancellation, 30-hour battery, Bluetooth 5.0",
        care_instructions: "Clean with dry cloth only",
        material: "Premium plastic and metal",
      },
    ],
    categories: { name: "Electronics" },
    sub_categories: { name: "Audio" },
  }

  if (!mockProduct) {
    notFound()
  }

  return mockProduct
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id)

  return (
    <div className="container mx-auto px-4 py-8">
      <ProductDetail product={product} />
      <div className="mt-16">
        <ProductReviews productId={product.id} />
      </div>
      <div className="mt-16">
        <RelatedProducts categoryId={product.category_id} currentProductId={product.id} />
      </div>
    </div>
  )
}
