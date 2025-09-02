'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Check, X, Eye, ExternalLink, Clock } from 'lucide-react'
import { timeAgo } from '@/lib/utils'

interface Post {
  id: string
  title: string
  excerpt: string
  sourceUrl: string
  sourceSite: string
  sourceType: string
  status: 'DRAFT' | 'PUBLISHED' | 'REJECTED'
  createdAt: string
  tags: string[]
  products: Array<{ name: string; slug: string }>
}

export function AdminPosts() {
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'DRAFT' | 'PUBLISHED' | 'REJECTED'>('all')
  const queryClient = useQueryClient()

  const { data: posts, isLoading, error } = useQuery({
    queryKey: ['admin-posts', selectedStatus],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (selectedStatus !== 'all') params.append('status', selectedStatus)
      
      const response = await fetch(`/api/admin/posts?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch posts')
      return response.json()
    }
  })

  const updateStatusMutation = useMutation({
    mutationFn: async ({ postId, status }: { postId: string; status: string }) => {
      const response = await fetch(`/api/admin/posts/${postId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })
      if (!response.ok) throw new Error('Failed to update post status')
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-posts'] })
    }
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PUBLISHED':
        return 'bg-green-100 text-green-800'
      case 'DRAFT':
        return 'bg-yellow-100 text-yellow-800'
      case 'REJECTED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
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

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-20 bg-muted rounded-md" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Failed to load posts. Please try again.</p>
      </div>
    )
  }

  const draftCount = posts?.filter(p => p.status === 'DRAFT').length || 0
  const publishedCount = posts?.filter(p => p.status === 'PUBLISHED').length || 0
  const rejectedCount = posts?.filter(p => p.status === 'REJECTED').length || 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Posts</h2>
          <p className="text-muted-foreground">Manage and moderate content from various sources</p>
        </div>
        
        {/* Status Filter */}
        <div className="flex space-x-2">
          {(['all', 'DRAFT', 'PUBLISHED', 'REJECTED'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedStatus === status
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {status === 'all' ? 'All' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-2xl font-bold text-yellow-600">{draftCount}</div>
          <div className="text-sm text-muted-foreground">Pending Review</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-2xl font-bold text-green-600">{publishedCount}</div>
          <div className="text-sm text-muted-foreground">Published</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-2xl font-bold text-red-600">{rejectedCount}</div>
          <div className="text-sm text-muted-foreground">Rejected</div>
        </div>
      </div>

      {/* Posts Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Post
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted">
              {posts?.map((post: Post) => (
                <tr key={post.id} className="hover:bg-muted/30">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium line-clamp-2">{post.title}</div>
                      <div className="text-sm text-muted-foreground mt-1 line-clamp-1">
                        {post.excerpt}
                      </div>
                      {post.products.length > 0 && (
                        <div className="text-xs text-primary mt-1">
                          Related: {post.products.map(p => p.name).join(', ')}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{getSourceIcon(post.sourceType)}</span>
                      <div>
                        <div className="text-sm font-medium">{post.sourceSite}</div>
                        <div className="text-xs text-muted-foreground">{post.sourceType}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(post.status)}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{timeAgo(new Date(post.createdAt))}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {post.status === 'DRAFT' && (
                        <>
                          <button
                            onClick={() => updateStatusMutation.mutate({ postId: post.id, status: 'PUBLISHED' })}
                            className="p-1 text-green-600 hover:text-green-800 transition-colors"
                            title="Approve"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => updateStatusMutation.mutate({ postId: post.id, status: 'REJECTED' })}
                            className="p-1 text-red-600 hover:text-red-800 transition-colors"
                            title="Reject"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => window.open(post.sourceUrl, '_blank')}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                        title="View Source"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bulk Actions */}
      {draftCount > 0 && (
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold mb-3">Bulk Actions</h3>
          <div className="flex space-x-3">
            <button
              onClick={() => {
                if (confirm(`Approve all ${draftCount} draft posts?`)) {
                  // Handle bulk approve
                }
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <Check className="w-4 h-4" />
              <span>Approve All Drafts</span>
            </button>
            <button
              onClick={() => {
                if (confirm(`Reject all ${draftCount} draft posts?`)) {
                  // Handle bulk reject
                }
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors flex items-center space-x-2"
            >
              <X className="w-4 h-4" />
              <span>Reject All Drafts</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
