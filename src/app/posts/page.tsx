'use client'

import { useQuery } from '@tanstack/react-query'
import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search, Filter, Clock, Tag } from 'lucide-react'
import { PostCard } from '@/components/post-card'
import { FilterChips } from '@/components/filter-chips'
import { timeAgo } from '@/lib/utils'

interface Post {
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

export default function PostsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  // State
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [selectedSeason, setSelectedSeason] = useState(searchParams.get('season') || 'all')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')
  const [selectedSource, setSelectedSource] = useState(searchParams.get('source') || 'all')

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams()
    if (searchQuery) params.set('search', searchQuery)
    if (selectedSeason !== 'all') params.set('season', selectedSeason)
    if (selectedCategory !== 'all') params.set('category', selectedCategory)
    if (selectedSource !== 'all') params.set('source', selectedSource)
    
    const newUrl = `/posts${params.toString() ? `?${params.toString()}` : ''}`
    router.push(newUrl, { scroll: false })
  }, [searchQuery, selectedSeason, selectedCategory, selectedSource, router])

  // Fetch posts
  const { data, isLoading, error } = useQuery({
    queryKey: ['posts', searchQuery, selectedSeason, selectedCategory, selectedSource],
    queryFn: async () => {
      const params = new URLSearchParams()
      params.append('status', 'published')
      if (searchQuery) params.append('search', searchQuery)
      if (selectedSeason !== 'all') params.append('season', selectedSeason)
      if (selectedCategory !== 'all') params.append('category', selectedCategory)
      if (selectedSource !== 'all') params.append('source', selectedSource)
      
      const response = await fetch(`/api/posts?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch posts')
      return response.json()
    }
  })

  const seasons = ['all', '1', '2', '3']
  const categories = ['all', 'Electronics', 'Beauty', 'Fashion', 'Home & Living', 'Jewelry', 'Healthcare', 'Automotive', 'Fintech']
  const sources = ['all', 'rss', 'youtube', 'linkedin', 'press', 'x']

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Search is handled by useEffect
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 py-12">
            <h1 className="text-5xl font-bold mb-6">Latest Updates</h1>
            <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
              Stay updated with the latest news, reviews, and insights about Shark Tank India products.
            </p>
          </div>
        </div>
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 max-w-md mx-auto">
              <div className="text-6xl mb-4">⚠️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Failed to load posts</h3>
              <p className="text-gray-600 mb-4">Something went wrong while fetching the latest updates.</p>
              <button
                onClick={() => window.location.reload()}
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-5xl font-bold mb-6">Latest Updates</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            Stay updated with the latest news, reviews, and insights about Shark Tank India products. 
            Our content is automatically curated from trusted sources and summarized for your convenience.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 sticky top-6">
              <h3 className="font-semibold mb-6 flex items-center text-gray-800 text-lg">
                <Filter className="w-5 h-5 mr-3 text-primary" />
                Filters
              </h3>

              {/* Search */}
              <div className="mb-6">
                <form onSubmit={handleSearch}>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search posts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 bg-gray-50 focus:bg-white"
                    />
                  </div>
                </form>
              </div>

              {/* Season Filter */}
              <FilterChips
                label="Season"
                options={seasons}
                selected={selectedSeason}
                onSelect={setSelectedSeason}
              />

              {/* Category Filter */}
              <FilterChips
                label="Category"
                options={categories}
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />

              {/* Source Filter */}
              <FilterChips
                label="Source"
                options={sources}
                selected={selectedSource}
                onSelect={setSelectedSource}
              />

              {/* Stats */}
              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="font-medium">Latest Update</span>
                </div>
                {data?.posts?.[0] && (
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-lg border border-blue-100">
                    <p className="text-sm text-blue-700 font-medium">
                      {timeAgo(new Date(data.posts[0].createdAt))}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Posts List */}
          <div className="flex-1">
            {/* Results Count */}
            <div className="mb-6">
              <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
                <p className="text-lg font-semibold text-gray-800">
                  {data?.pagination?.total || 0} posts found
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Showing {data?.posts?.length || 0} of {data?.pagination?.total || 0} results
                </p>
              </div>
            </div>

            {/* Posts */}
            {isLoading ? (
              <div className="space-y-6">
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
            ) : data?.posts?.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No posts found</h3>
                  <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
                  <button
                    onClick={() => {
                      setSearchQuery('')
                      setSelectedSeason('all')
                      setSelectedCategory('all')
                      setSelectedSource('all')
                    }}
                    className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {data?.posts?.map((post: Post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {data?.pagination?.pages > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
                  <div className="flex space-x-2">
                    {Array.from({ length: data.pagination.pages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => {
                          const params = new URLSearchParams(searchParams)
                          params.set('page', page.toString())
                          router.push(`/posts?${params.toString()}`)
                        }}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                          page === data.pagination.page
                            ? 'bg-primary text-white shadow-lg'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
