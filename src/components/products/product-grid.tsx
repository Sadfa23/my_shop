import { ProductCard } from "./product-card"

// Mock data - in a real app, this would come from your database
const mockProducts = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    brand: "AudioTech",
    product_variants: [{ id: 1, price: 299.99, color: "Black", size: "One Size" }],
    product_media: [
      { url: "/placeholder.svg?height=300&width=300&text=Headphones", alt_text: "Premium Wireless Headphones" },
    ],
  },
  {
    id: 2,
    name: "Designer Leather Jacket",
    brand: "StyleCo",
    product_variants: [{ id: 2, price: 199.99, color: "Brown", size: "M" }],
    product_media: [
      { url: "/placeholder.svg?height=300&width=300&text=Leather+Jacket", alt_text: "Designer Leather Jacket" },
    ],
  },
  {
    id: 3,
    name: "Smart Fitness Watch",
    brand: "TechFit",
    product_variants: [{ id: 3, price: 249.99, color: "Silver", size: "One Size" }],
    product_media: [{ url: "/placeholder.svg?height=300&width=300&text=Smart+Watch", alt_text: "Smart Fitness Watch" }],
  },
  {
    id: 4,
    name: "Minimalist Desk Lamp",
    brand: "HomeDesign",
    product_variants: [{ id: 4, price: 89.99, color: "White", size: "One Size" }],
    product_media: [{ url: "/placeholder.svg?height=300&width=300&text=Desk+Lamp", alt_text: "Minimalist Desk Lamp" }],
  },
  {
    id: 5,
    name: "Organic Cotton T-Shirt",
    brand: "EcoWear",
    product_variants: [{ id: 5, price: 29.99, color: "Navy", size: "L" }],
    product_media: [{ url: "/placeholder.svg?height=300&width=300&text=T-Shirt", alt_text: "Organic Cotton T-Shirt" }],
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    brand: "SoundWave",
    product_variants: [{ id: 6, price: 79.99, color: "Blue", size: "One Size" }],
    product_media: [{ url: "/placeholder.svg?height=300&width=300&text=Speaker", alt_text: "Bluetooth Speaker" }],
  },
]

interface ProductGridProps {
  searchParams: {
    category?: string
    subcategory?: string
    search?: string
    sort?: string
    page?: string
  }
}

export function ProductGrid({ searchParams }: ProductGridProps) {
  // In a real app, you would filter and sort based on searchParams
  const products = mockProducts

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">{products.length} products found</p>
        <select className="border rounded-md px-3 py-2">
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
