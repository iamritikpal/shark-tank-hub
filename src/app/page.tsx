import { HeroSection } from '@/components/hero-section'
import { LatestNews } from '@/components/latest-news'

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Blog Posts */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Blog Posts</h2>
          <p className="text-muted-foreground text-lg">
            Stay updated with the latest blog posts and insights from Shark Tank India
          </p>
        </div>
        <LatestNews />
      </section>
    </div>
  )
}
