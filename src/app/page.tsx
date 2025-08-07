import { HeroSection } from "@/components/home/hero-section"
import { FeaturedCategories } from "@/components/home/featured-categories"
import { FeaturedProducts } from "@/components/home/featured-products"
import { NewsletterSection } from "@/components/home/newsletter-section"

export default function HomePage() {
  return (
    <div className="space-y-16">
      <HeroSection />
      <FeaturedCategories />
      <FeaturedProducts />
      <NewsletterSection />
    </div>
  )
}
