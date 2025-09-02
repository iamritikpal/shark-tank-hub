'use client'

import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import { ExternalLink, Clock, Tag } from 'lucide-react'
import { timeAgo, truncateText } from '@/lib/utils'

interface RecentPost {
  id: string
  title: string
  slug: string
  excerpt: string
  sourceUrl: string
  sourceSite: string
  sourceType: string
  tags: string
  createdAt: string
  products: Array<{ name: string; slug: string }>
}

export function RecentPosts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['recent-posts'],
    queryFn: async () => {
      const response = await fetch('/api/posts?status=published&limit=6')
      if (!response.ok) throw new Error('Failed to fetch recent posts')
      return response.json()
    }
  })

  const posts = data?.posts || []

  const getSourceIcon = (sourceType: string) => {
    switch (sourceType) {
      case 'rss':
        return '📰'
      case 'youtube':
        return '📺'
      case 'linkedin':
        return '💼'
      case 'press':
        return '📢'
      case 'x':
        return '🐦'
      default:
        return '📄'
    }
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 max-w-md mx-auto">
          <div className="text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Failed to load posts</h3>
          <p className="text-gray-600 mb-4">Something went wrong while fetching recent posts.</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts?.map((post: RecentPost) => (
        <article key={post.id} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{getSourceIcon(post.sourceType)}</span>
                <span className="text-sm font-semibold text-gray-700">{post.sourceSite}</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                <Clock className="w-3 h-3" />
                <span>{timeAgo(new Date(post.createdAt))}</span>
              </div>
            </div>

            {/* Title */}
            <h3 className="font-semibold text-lg mb-3 line-clamp-2 hover:text-primary transition-colors">
              <Link href={`/posts/${post.slug}`}>
                {post.title}
              </Link>
            </h3>

            {/* Excerpt */}
            <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
              {truncateText(post.excerpt, 150)}
            </p>

            {/* Tags */}
            {post.tags && (
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {post.tags.split(', ').slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full font-medium border border-blue-100"
                    >
                      #{tag.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Related Products */}
            {post.products.length > 0 && (
              <div className="mb-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-100">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-semibold text-green-800">Related Products</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {post.products.map((product) => (
                    <Link
                      key={product.slug}
                      href={`/products/${product.slug}`}
                      className="text-xs bg-white px-3 py-1 rounded-full text-green-700 hover:bg-green-50 transition-colors border border-green-200"
                    >
                      {product.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <Link
                href={`/posts/${post.slug}`}
                className="text-primary hover:underline text-sm font-medium flex items-center space-x-1"
              >
                <span>Read More</span>
              </Link>
              
              {/* Only show original link if sourceUrl exists and is not empty */}
              {post.sourceUrl && post.sourceUrl.trim() !== "" && (
                <a
                  href={post.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-gray-50"
                >
                  <span>Original</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
