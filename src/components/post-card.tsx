'use client'

import Link from 'next/link'
import { ExternalLink, Clock, Tag } from 'lucide-react'
import { timeAgo, truncateText } from '@/lib/utils'

interface PostCardProps {
  post: {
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
}

export function PostCard({ post }: PostCardProps) {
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

  const getSourceColor = (sourceType: string) => {
    switch (sourceType) {
      case 'rss':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'youtube':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'linkedin':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'press':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'x':
        return 'bg-gray-100 text-gray-800 border-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <article className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{getSourceIcon(post.sourceType)}</span>
            <span className="font-semibold text-sm">{post.sourceSite}</span>
          </div>
          <span className={`px-3 py-1 text-xs rounded-full bg-white/20 backdrop-blur-sm border border-white/30`}>
            {post.sourceType.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center space-x-4 text-xs text-blue-100">
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{timeAgo(new Date(post.createdAt))}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors leading-tight">
          <Link href={`/posts/${post.slug}`} className="hover:text-primary transition-colors">
            {post.title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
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
  )
}
