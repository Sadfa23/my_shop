import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import axios from "axios"


const categories = [
  {
    id: 1,
    name: "Fashion",
    description: "Trendy clothing and accessories",
    image: "/placeholder.svg?height=300&width=400&text=Fashion",
    href: "/products?category=fashion",
  },
  {
    id: 2,
    name: "Electronics",
    description: "Latest gadgets and tech",
    image: "/placeholder.svg?height=300&width=400&text=Electronics",
    href: "/products?category=electronics",
  },
  {
    id: 3,
    name: "Home & Living",
    description: "Beautiful home decor",
    image: "/placeholder.svg?height=300&width=400&text=Home+Decor",
    href: "/products?category=home",
  },
  {
    id: 4,
    name: "Sports & Fitness",
    description: "Gear for active lifestyle",
    image: "/placeholder.svg?height=300&width=400&text=Sports",
    href: "/products?category=sports",
  },
]

export async function FeaturedCategories() {
  const response = await axios.get("http://localhost:3000/api/categories");
  const category_list = await response.data
  console.log("Catogory list", category_list.name)

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
        <p className="text-xl text-gray-600">Find exactly what you're looking for</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link key={category.id} href={category.href}>
            <Card className="group hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-gray-600">{category.description}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
