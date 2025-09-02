'use client'

import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { ProductCard } from '../product-card'
import { FilterChips } from '../filter-chips'

interface Product {
  id: string
  name: string
  brand: string
  shortDesc: string
  category: string
  season: number
  episode: number
  priceINR: number
  rating: number
  availability: string
  images: Array<{ url: string; alt: string }>
  affiliateLinks: Array<{ id: string; vendor: string; url: string }>
  tags: string
}

export function ProductGalleryTab() {
  const [selectedSeason, setSelectedSeason] = useState<string>('all')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('popularity')

  const { data, isLoading, error } = useQuery({
    queryKey: ['products', selectedSeason, selectedCategory, sortBy],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (selectedSeason !== 'all') params.append('season', selectedSeason)
      if (selectedCategory !== 'all') params.append('category', selectedCategory)
      params.append('sort', sortBy)
      
      const response = await fetch(`/api/products?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch products')
      return response.json()
    }
  })

  const products = data?.products || []

  const seasons = ['all', '1', '2', '3']
  const categories = ['all', 'Electronics', 'Beauty', 'Fashion', 'Home & Living', 'Jewelry', 'Healthcare', 'Automotive', 'Fintech']
  const sortOptions = [
    { value: 'popularity', label: 'Popularity' },
    { value: 'price', label: 'Price' },
    { value: 'rating', label: 'Rating' },
    { value: 'newest', label: 'Newest' }
  ]

  if (isLoading) {
    return (
      <div className="p-4 space-y-4">
        <div className="animate-pulse space-y-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-32 bg-muted rounded-md" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <p>Failed to load products. Please try again.</p>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4">
      {/* Filters and Sort */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Filters & Sort</h3>
        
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

        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Sort by</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Products</h3>
        
        {products?.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <p>No products found with current filters.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {products?.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
