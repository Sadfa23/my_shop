import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const mockReviews = [
  {
    id: 1,
    user: { name: "Sarah Johnson", avatar: "/placeholder.svg?height=40&width=40&text=SJ" },
    rating: 5,
    comment: "Absolutely love this product! The quality is outstanding and it arrived quickly.",
    created_at: "2024-01-15",
  },
  {
    id: 2,
    user: { name: "Mike Chen", avatar: "/placeholder.svg?height=40&width=40&text=MC" },
    rating: 4,
    comment: "Great value for money. Would definitely recommend to others.",
    created_at: "2024-01-10",
  },
  {
    id: 3,
    user: { name: "Emily Davis", avatar: "/placeholder.svg?height=40&width=40&text=ED" },
    rating: 5,
    comment: "Perfect fit and excellent quality. Exceeded my expectations!",
    created_at: "2024-01-08",
  },
]

export function ProductReviews({ productId }: { productId: number }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Customer Reviews</h2>

      <div className="grid gap-6">
        {mockReviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={review.user.avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {review.user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold">{review.user.name}</h4>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{review.created_at}</span>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
