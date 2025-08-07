import { ProductGrid } from "@/components/products/product-grid"
import { ProductFilters } from "@/components/products/product-filters"
import { Suspense } from "react"
import { ProductGridSkeleton } from "@/components/products/product-grid-skeleton"

interface SearchParams {
  category?: string
  subcategory?: string
  search?: string
  sort?: string
  page?: string
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0">
          <ProductFilters />
        </aside>
        <div className="flex-1">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              {searchParams.search ? `Search results for "${searchParams.search}"` : "All Products"}
            </h1>
            <p className="text-gray-600 mt-2">Discover our amazing collection</p>
          </div>
          <Suspense fallback={<ProductGridSkeleton />}>
            <ProductGrid searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
