'use client'

import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import { Star, ShoppingCart } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

interface FeaturedProduct {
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
  popularity: number
}

export function FeaturedProducts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['featured-products'],
    queryFn: async () => {
      const response = await fetch('/api/products?featured=true&limit=3')
      if (!response.ok) throw new Error('Failed to fetch featured products')
      return response.json()
    }
  })

  const products = data?.products || []

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-muted rounded-xl h-64 mb-4"></div>
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-3 bg-muted rounded mb-2"></div>
            <div className="h-3 bg-muted rounded w-2/3"></div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Failed to load featured products. Please try again.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {products?.map((product: FeaturedProduct) => (
        <div key={product.id} className="group">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            {/* Product Image - Larger and more prominent */}
            <div className="relative h-64 bg-gray-100 overflow-hidden">
              {product.images[0] ? (
                <img
                  src={product.images[0].url}
                  alt={product.images[0].alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                  <span className="text-gray-400 text-lg">No Image</span>
                </div>
              )}
              
              {/* Season/Episode Badge */}
              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full shadow-lg">
                  S{product.season}E{product.episode}
                </span>
              </div>

              {/* Category Badge */}
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-700 text-sm font-medium rounded-full shadow-lg">
                  {product.category}
                </span>
              </div>

              {/* Availability Badge */}
              <div className="absolute bottom-3 right-3">
                <span className={`px-3 py-1 text-sm font-medium rounded-full shadow-lg ${
                  product.availability === 'In Stock' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {product.availability}
                </span>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-6">
              {/* Brand */}
              <p className="text-sm text-muted-foreground mb-2 font-medium">{product.brand}</p>
              
              {/* Title */}
              <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                <Link href={`/products/${product.id}`}>
                  {product.name}
                </Link>
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {product.shortDesc}
              </p>

              {/* Price and Rating */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {product.priceINR > 0 && (
                    <span className="font-bold text-xl text-primary">
                      {formatPrice(product.priceINR)}
                    </span>
                  )}
                  {product.rating > 0 && (
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Affiliate Button */}
              {product.affiliateLinks.length > 0 && (
                <button
                  onClick={() => {
                    const primaryLink = product.affiliateLinks.find(link => link.vendor === 'Amazon') || 
                                      product.affiliateLinks.find(link => link.vendor === 'Flipkart') ||
                                      product.affiliateLinks[0]
                    if (primaryLink) {
                      const trackingUrl = `/api/track/affiliate?aid=${primaryLink.id}&pid=${product.id}&to=${encodeURIComponent(primaryLink.url)}`
                      window.open(trackingUrl, '_blank')
                    }
                  }}
                  className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Buy Now</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
