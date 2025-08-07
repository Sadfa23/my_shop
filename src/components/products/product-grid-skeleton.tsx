import { Card, CardContent } from "@/components/ui/card"

export function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i} className="animate-pulse">
          <CardContent className="p-0">
            <div className="bg-gray-200 h-64 rounded-t-lg"></div>
            <div className="p-4 space-y-3">
              <div className="bg-gray-200 h-4 w-20 rounded"></div>
              <div className="bg-gray-200 h-5 w-full rounded"></div>
              <div className="flex justify-between items-center">
                <div className="bg-gray-200 h-6 w-16 rounded"></div>
                <div className="bg-gray-200 h-8 w-24 rounded"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
