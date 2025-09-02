'use client'

import { useQuery } from '@tanstack/react-query'
import { notFound } from 'next/navigation'
import { ExternalLink, Clock, Tag, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { timeAgo } from '@/lib/utils'

interface Post {
  id: string
  title: string
  slug: string
  excerpt: string
  contentMD: string
  sourceUrl: string
  sourceSite: string
  sourceType: string
  tags: string
  createdAt: string
  products: Array<{ name: string; slug: string }>
}

export default function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { data: post, isLoading, error } = useQuery({
    queryKey: ['post', params],
    queryFn: async () => {
      const { slug } = await params
      const response = await fetch(`/api/posts/${slug}`)
      if (!response.ok) {
        if (response.status === 404) {
          notFound()
        }
        throw new Error('Failed to fetch post')
      }
      return response.json()
    }
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded mb-4 w-1/3"></div>
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-muted-foreground">Failed to load post. Please try again.</p>
          </div>
        </div>
      </div>
    )
  }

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center space-x-4 mb-6">
            <Link
              href="/posts"
              className="flex items-center space-x-2 text-blue-100 hover:text-white transition-colors bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Posts</span>
            </Link>
          </div>
          
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-3">
              <span className="text-4xl">{getSourceIcon(post.sourceType)}</span>
              <div>
                <span className="text-lg font-semibold">{post.sourceSite}</span>
                <div className="text-blue-100 text-sm">{post.sourceType.toUpperCase()}</div>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-blue-100 bg-white/10 px-4 py-2 rounded-lg">
              <Clock className="w-4 h-4" />
              <span>{timeAgo(new Date(post.createdAt))}</span>
            </div>
          </div>

          <h1 className="text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
          <p className="text-xl text-blue-100 max-w-4xl leading-relaxed">{post.excerpt}</p>
        </div>
      </div>

            <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                             {/* Content */}
               <div className="prose prose-lg max-w-none">
                 {post.contentMD ? (
                   <div className="text-gray-700 leading-relaxed text-lg space-y-6">
                     {post.contentMD.split('\n\n').map((paragraph, index) => {
                       // Handle markdown headers
                       if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                         return (
                           <h3 key={index} className="text-2xl font-bold text-gray-800 mt-8 mb-4">
                             {paragraph.replace(/\*\*/g, '')}
                           </h3>
                         )
                       }
                       
                       // Handle numbered lists
                       if (paragraph.match(/^\*\*[0-9]+\.\s/)) {
                         const title = paragraph.match(/^\*\*[0-9]+\.\s(.+?)\*\*/)?.[1] || ''
                         const content = paragraph.replace(/^\*\*[0-9]+\.\s.+?\*\*\s*/, '')
                         return (
                           <div key={index} className="bg-gray-50 p-6 rounded-xl border-l-4 border-primary">
                             <h4 className="text-lg font-semibold text-gray-800 mb-3">{title}</h4>
                             <p className="text-gray-700">{content}</p>
                           </div>
                         )
                       }
                       
                       // Handle bullet points
                       if (paragraph.startsWith('- ')) {
                         const items = paragraph.split('\n').filter(item => item.trim().startsWith('- '))
                         return (
                           <div key={index} className="space-y-2">
                             {items.map((item, itemIndex) => (
                               <div key={itemIndex} className="flex items-start space-x-3">
                                 <span className="text-primary mt-2">•</span>
                                 <span className="text-gray-700">{item.replace('- ', '')}</span>
                               </div>
                             ))}
                           </div>
                         )
                       }
                       
                       // Regular paragraphs
                       if (paragraph.trim()) {
                         return (
                           <p key={index} className="text-gray-700 leading-relaxed">
                             {paragraph}
                           </p>
                         )
                       }
                       
                       return null
                     })}
                   </div>
                 ) : (
                   <div className="text-gray-700 leading-relaxed text-lg space-y-4">
                     <p className="text-xl font-medium text-gray-800 mb-6">{post.excerpt}</p>
                     <p className="text-gray-600">This is a curated summary of the original article. The full content provides insights and analysis about the topic.</p>
                     <p className="text-gray-600">For more detailed information, please refer to the original source or explore our related products and content.</p>
                   </div>
                 )}
               </div>

                             {/* Source Link */}
               {post.sourceUrl && post.sourceUrl.trim() !== "" && (
                 <div className="mt-8 pt-6 border-t border-gray-200">
                   <a
                     href={post.sourceUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="inline-flex items-center space-x-2 text-primary hover:underline font-medium bg-primary/10 px-6 py-3 rounded-xl hover:bg-primary/20 transition-all duration-300 hover:scale-105"
                   >
                     <span>Read original article</span>
                     <ExternalLink className="w-4 h-4" />
                   </a>
                 </div>
               )}

               {/* Related Content Section */}
               <div className="mt-8 pt-6 border-t border-gray-200">
                 <h3 className="text-xl font-semibold text-gray-800 mb-4">Explore More</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <Link
                     href="/posts"
                     className="p-4 border border-gray-200 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                   >
                     <h4 className="font-medium text-gray-800 group-hover:text-primary transition-colors">
                       All Blog Posts
                     </h4>
                     <p className="text-sm text-gray-600 mt-1">Discover more insights and stories</p>
                   </Link>
                   <Link
                     href="/products"
                     className="p-4 border border-gray-200 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                   >
                     <h4 className="font-medium text-gray-800 group-hover:text-primary transition-colors">
                       Browse Products
                     </h4>
                     <p className="text-sm text-gray-600 mt-1">Explore Shark Tank India products</p>
                   </Link>
                 </div>
               </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tags */}
            {post.tags && (
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <h3 className="font-semibold mb-4 flex items-center text-gray-800">
                  <Tag className="w-4 h-4 mr-2 text-primary" />
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.split(', ').map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 text-sm bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full font-medium border border-blue-200 hover:from-blue-100 hover:to-purple-100 transition-all duration-300"
                    >
                      #{tag.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Related Products */}
            {post.products.length > 0 && (
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <h3 className="font-semibold mb-4 text-gray-800">Related Products</h3>
                <div className="space-y-3">
                  {post.products.map((product) => (
                    <Link
                      key={product.slug}
                      href={`/products/${product.slug}`}
                      className="block p-4 border border-gray-200 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                    >
                      <h4 className="font-medium text-sm text-gray-800 group-hover:text-primary transition-colors">
                        {product.name}
                      </h4>
                      <div className="text-xs text-gray-500 mt-1">Click to view details</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Share Section */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="font-semibold mb-4 text-gray-800">Share This Post</h3>
              <div className="flex space-x-3">
                <button className="p-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                  📘 Facebook
                </button>
                <button className="p-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                  🐦 Twitter
                </button>
                <button className="p-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                  💼 LinkedIn
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
