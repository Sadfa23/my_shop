import { ProductCard } from "@/components/products/product-card"

const featuredProducts = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    brand: "AudioTech",
    product_variants: [
      {
        id: 1,
        price: 299.99,
        color: "Black",
        size: "One Size",
      },
    ],
    product_media: [
      {
        url: "/placeholder.svg?height=300&width=300&text=Headphones",
        alt_text: "Premium Wireless Headphones",
      },
    ],
  },
  {
    id: 2,
    name: "Designer Leather Jacket",
    brand: "StyleCo",
    product_variants: [
      {
        id: 2,
        price: 199.99,
        color: "Brown",
        size: "M",
      },
    ],
    product_media: [
      {
        url: "/placeholder.svg?height=300&width=300&text=Leather+Jacket",
        alt_text: "Designer Leather Jacket",
      },
    ],
  },
  {
    id: 3,
    name: "Smart Fitness Watch",
    brand: "TechFit",
    product_variants: [
      {
        id: 3,
        price: 249.99,
        color: "Silver",
        size: "One Size",
      },
    ],
    product_media: [
      {
        url: "/placeholder.svg?height=300&width=300&text=Smart+Watch",
        alt_text: "Smart Fitness Watch",
      },
    ],
  },
  {
    id: 4,
    name: "Minimalist Desk Lamp",
    brand: "HomeDesign",
    product_variants: [
      {
        id: 4,
        price: 89.99,
        color: "White",
        size: "One Size",
      },
    ],
    product_media: [
      {
        url: "/placeholder.svg?height=300&width=300&text=Desk+Lamp",
        alt_text: "Minimalist Desk Lamp",
      },
    ],
  },
]

export function FeaturedProducts() {
  return (
    <section className="container mx-auto px-4 py-16 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
        <p className="text-xl text-gray-600">Handpicked favorites just for you</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
