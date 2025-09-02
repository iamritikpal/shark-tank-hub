'use client'

import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import { ExternalLink, Clock, Tag, TrendingUp, Calendar } from 'lucide-react'
import { timeAgo, truncateText, safeOpenUrl } from '@/lib/utils'

interface NewsItem {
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

export function LatestNews() {
  const [page, setPage] = useState(1)
  const [allPosts, setAllPosts] = useState<NewsItem[]>([])
  const [hasMore, setHasMore] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const postsPerPage = 6

  const { data, isLoading, error } = useQuery({
    queryKey: ['latest-blog-posts', page],
    queryFn: async () => {
      const response = await fetch(`/api/posts?status=published&limit=${postsPerPage}&page=${page}`)
      if (!response.ok) throw new Error('Failed to fetch blog posts')
      return response.json()
    }
  })

  // Check if there are more posts available after initial load
  useEffect(() => {
    if (data && page === 1) {
      console.log('Initial data:', data)
      console.log('Posts count:', data.posts?.length)
      console.log('Pagination:', data.pagination)
      
      // If we got fewer posts than requested, there are no more posts
      if (data.posts.length < postsPerPage) {
        setHasMore(false)
      } else {
        // Check if there are more posts by fetching the next page
        fetch(`/api/posts?status=published&limit=${postsPerPage}&page=2`)
          .then(response => response.json())
          .then(nextPageData => {
            console.log('Next page data:', nextPageData)
            if (!nextPageData.posts || nextPageData.posts.length === 0) {
              setHasMore(false)
            }
          })
          .catch(() => {
            setHasMore(false)
          })
      }
    }
  }, [data, page, postsPerPage])

  const handleLoadMore = async () => {
    const nextPage = page + 1
    setIsLoadingMore(true)
    try {
      const response = await fetch(`/api/posts?status=published&limit=${postsPerPage}&page=${nextPage}`)
      if (response.ok) {
        const newData = await response.json()
        if (newData.posts && newData.posts.length > 0) {
          setAllPosts(prev => [...prev, ...newData.posts])
          setPage(nextPage)
          // Check if there are more posts available
          if (newData.posts.length < postsPerPage) {
            setHasMore(false)
          }
        } else {
          setHasMore(false)
        }
      }
    } catch (error) {
      console.error('Error loading more posts:', error)
    } finally {
      setIsLoadingMore(false)
    }
  }

  // Combine initial posts with loaded posts
  const blogPosts = page === 1 ? (data?.posts || []) : [...(data?.posts || []), ...allPosts]

  console.log('Current state:', { blogPosts: blogPosts.length, hasMore, page, allPosts: allPosts.length })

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
        return 'bg-blue-100 text-blue-800'
      case 'youtube':
        return 'bg-red-100 text-red-800'
      case 'linkedin':
        return 'bg-blue-100 text-blue-800'
      case 'press':
        return 'bg-purple-100 text-purple-800'
      case 'x':
        return 'bg-black text-white'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (isLoading && page === 1) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-48 bg-gray-200"></div>
              <div className="p-6">
                <div className="h-4 bg-gray-200 rounded mb-3"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Failed to load blog posts. Please try again.</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts?.map((blogPost: NewsItem) => (
          <article key={blogPost.id} className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            {/* Header with gradient background */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{getSourceIcon(blogPost.sourceType)}</span>
                  <span className="font-semibold text-sm">{blogPost.sourceSite}</span>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${getSourceColor(blogPost.sourceType)}`}>
                  {blogPost.sourceType.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center space-x-4 text-xs text-blue-100">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{new Date(blogPost.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{timeAgo(new Date(blogPost.createdAt))}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Title */}
              <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors leading-tight">
                <Link href={`/posts/${blogPost.slug}`} className="hover:text-primary transition-colors">
                  {blogPost.title}
                </Link>
              </h3>

              {/* Excerpt */}
              <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
                {truncateText(blogPost.excerpt, 120)}
              </p>

              {/* Tags */}
              {blogPost.tags && (
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {blogPost.tags.split(', ').slice(0, 3).map((tag) => (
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
              {blogPost.products.length > 0 && (
                <div className="mb-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-100">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-800">Related Products</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {blogPost.products.map((product) => (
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
                <div className="flex items-center space-x-2">
                  <Link
                    href={`/posts/${blogPost.slug}`}
                    className="text-primary text-sm font-semibold flex items-center space-x-1 hover:underline"
                  >
                    <TrendingUp className="w-4 h-4" />
                    <span>Read More</span>
                  </Link>
                </div>
                
                {/* Only show original link if sourceUrl exists and is not empty */}
                {blogPost.sourceUrl && blogPost.sourceUrl.trim() !== "" && (
                  <a
                    href={blogPost.sourceUrl}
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

      {/* Load More Button */}
      {blogPosts.length > 0 && hasMore && (
        <div className="text-center">
          <button
            onClick={handleLoadMore}
            disabled={isLoadingMore}
            className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoadingMore ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Loading...
              </>
            ) : (
              'Load More Blog Posts'
            )}
          </button>
        </div>
      )}

      {/* No More Posts Message */}
      {!hasMore && allPosts.length > 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground text-lg">No more blog posts to load.</p>
        </div>
      )}
    </div>
  )
}
