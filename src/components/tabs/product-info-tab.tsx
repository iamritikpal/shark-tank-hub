'use client'

import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { PostCard } from '../post-card'
import { FilterChips } from '../filter-chips'
import { timeAgo } from '@/lib/utils'

interface Post {
  id: string
  title: string
  excerpt: string
  sourceUrl: string
  sourceSite: string
  sourceType: string
  tags: string
  createdAt: string
  products: Array<{ name: string; slug: string }>
}

export function ProductInfoTab() {
  const [selectedSeason, setSelectedSeason] = useState<string>('all')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedSource, setSelectedSource] = useState<string>('all')

  const { data, isLoading, error } = useQuery({
    queryKey: ['posts', selectedSeason, selectedCategory, selectedSource],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (selectedSeason !== 'all') params.append('season', selectedSeason)
      if (selectedCategory !== 'all') params.append('category', selectedCategory)
      if (selectedSource !== 'all') params.append('source', selectedSource)
      
      const response = await fetch(`/api/posts?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch posts')
      return response.json()
    }
  })

  const posts = data?.posts || []

  const seasons = ['all', '1', '2', '3']
  const categories = ['all', 'Electronics', 'Beauty', 'Fashion', 'Home & Living', 'Jewelry', 'Healthcare', 'Automotive', 'Fintech']
  const sources = ['all', 'rss', 'youtube', 'linkedin', 'press', 'x']

  if (isLoading) {
    return (
      <div className="p-4 space-y-4">
        <div className="animate-pulse space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-24 bg-muted rounded-md" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <p>Failed to load posts. Please try again.</p>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4">
      {/* Filters */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Quick Filters</h3>
        
        <FilterChips
          label="Season"
          options={seasons}
          selected={selectedSeason}
          onSelect={setSelectedSeason}
        />
        
        <FilterChips
          label="Category"
          options={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
        
        <FilterChips
          label="Source"
          options={sources}
          selected={selectedSource}
          onSelect={setSelectedSource}
        />
      </div>

      {/* Posts List */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Recent Posts</h3>
        
        {posts?.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <p>No posts found with current filters.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {posts?.map((post: Post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
