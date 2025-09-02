'use client'

import Link from 'next/link'
import { Star, ShoppingCart, ExternalLink } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

interface ProductCardProps {
  product: {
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
}

export function ProductCard({ product }: ProductCardProps) {
  const primaryAffiliate = product.affiliateLinks.find(link => link.vendor === 'Amazon') || 
                          product.affiliateLinks.find(link => link.vendor === 'Flipkart') ||
                          product.affiliateLinks[0]

  const handleAffiliateClick = (affiliateId: string, redirectUrl: string) => {
    const trackingUrl = `/api/track/affiliate?aid=${affiliateId}&pid=${product.id}&to=${encodeURIComponent(redirectUrl)}`
    window.open(trackingUrl, '_blank')
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Product Image - Larger and more prominent */}
      <div className="relative h-64 bg-gray-100 overflow-hidden">
        {product.images[0] ? (
          <img
            src={product.images[0].url}
            alt={product.images[0].alt}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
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
        <h3 className="font-bold text-lg mb-3 line-clamp-2 hover:text-primary transition-colors">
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

        {/* Affiliate Buttons */}
        <div className="space-y-3">
          {/* Primary CTA */}
          {primaryAffiliate && (
            <button
              onClick={() => handleAffiliateClick(primaryAffiliate.id, primaryAffiliate.url)}
              className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Buy on {primaryAffiliate.vendor}</span>
            </button>
          )}

          {/* Secondary CTAs */}
          {product.affiliateLinks.length > 1 && (
            <div className="grid grid-cols-2 gap-2">
              {product.affiliateLinks.slice(0, 2).map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleAffiliateClick(link.id, link.url)}
                  className="bg-gray-100 text-gray-700 py-2 px-3 rounded-md text-xs font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-1"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>{link.vendor}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tags */}
        {product.tags && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex flex-wrap gap-1">
              {product.tags.split(', ').slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full font-medium"
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
