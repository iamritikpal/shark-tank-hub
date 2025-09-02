'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Plus, Edit, Trash2, ExternalLink, TrendingUp, Clock } from 'lucide-react'

interface AffiliateLink {
  id: string
  vendor: string
  url: string
  clicks: number
  lastCheckedAt: string
  product: {
    id: string
    name: string
    brand: string
  }
}

export function AdminAffiliateLinks() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingLink, setEditingLink] = useState<AffiliateLink | null>(null)
  const queryClient = useQueryClient()

  const { data: affiliateLinks, isLoading, error } = useQuery({
    queryKey: ['admin-affiliate-links'],
    queryFn: async () => {
      const response = await fetch('/api/admin/affiliate-links')
      if (!response.ok) throw new Error('Failed to fetch affiliate links')
      return response.json()
    }
  })

  const deleteMutation = useMutation({
    mutationFn: async (linkId: string) => {
      const response = await fetch(`/api/admin/affiliate-links/${linkId}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to delete affiliate link')
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-affiliate-links'] })
    }
  })

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-muted rounded-md" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Failed to load affiliate links. Please try again.</p>
      </div>
    )
  }

  const totalClicks = affiliateLinks?.reduce((sum: number, link: AffiliateLink) => sum + link.clicks, 0) || 0
  const activeLinks = affiliateLinks?.filter((link: AffiliateLink) => link.clicks > 0).length || 0
  const topVendor = affiliateLinks?.reduce((top: string, link: AffiliateLink) => 
    link.clicks > (affiliateLinks.find(l => l.vendor === top)?.clicks || 0) ? link.vendor : top, 'Amazon'
  ) || 'Amazon'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Affiliate Links</h2>
          <p className="text-muted-foreground">Manage affiliate links and track performance</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Link</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-2xl font-bold text-blue-600">{totalClicks}</div>
          <div className="text-sm text-muted-foreground">Total Clicks</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-2xl font-bold text-green-600">{activeLinks}</div>
          <div className="text-sm text-muted-foreground">Active Links</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-2xl font-bold text-purple-600">{topVendor}</div>
          <div className="text-sm text-muted-foreground">Top Vendor</div>
        </div>
      </div>

      {/* Affiliate Links Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Vendor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  URL
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Clicks
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Last Checked
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted">
              {affiliateLinks?.map((link: AffiliateLink) => (
                <tr key={link.id} className="hover:bg-muted/30">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium">{link.product.name}</div>
                      <div className="text-sm text-muted-foreground">{link.product.brand}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {link.vendor}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-xs truncate">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline text-sm"
                      >
                        {link.url}
                      </a>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="font-medium">{link.clicks}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>
                        {link.lastCheckedAt 
                          ? new Date(link.lastCheckedAt).toLocaleDateString()
                          : 'Never'
                        }
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setEditingLink(link)}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => window.open(link.url, '_blank')}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                        title="Test Link"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this affiliate link?')) {
                            deleteMutation.mutate(link.id)
                          }
                        }}
                        className="p-1 text-red-500 hover:text-red-700 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {(isAddModalOpen || editingLink) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">
              {editingLink ? 'Edit Affiliate Link' : 'Add New Affiliate Link'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Product</label>
                <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                  <option value="">Select product</option>
                  {/* Product options would be populated here */}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Vendor</label>
                <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                  <option value="">Select vendor</option>
                  <option value="Amazon">Amazon</option>
                  <option value="Flipkart">Flipkart</option>
                  <option value="Brand">Brand</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">URL</label>
                <input
                  type="url"
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter affiliate URL"
                  defaultValue={editingLink?.url}
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => {
                    setIsAddModalOpen(false)
                    setEditingLink(null)
                  }}
                  className="px-4 py-2 border rounded-md hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Handle save logic here
                    setIsAddModalOpen(false)
                    setEditingLink(null)
                  }}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                  {editingLink ? 'Update Link' : 'Add Link'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
