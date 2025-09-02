'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProductInfoTab } from './tabs/product-info-tab'
import { ProductGalleryTab } from './tabs/product-gallery-tab'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function RightSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  if (isCollapsed) {
    return (
      <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-40">
        <button
          onClick={() => setIsCollapsed(false)}
          className="bg-primary text-primary-foreground p-2 rounded-l-lg shadow-lg hover:bg-primary/90 transition-colors"
          aria-label="Expand sidebar"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    )
  }

  return (
    <div className="w-80 border-l bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-semibold">Quick Access</h2>
        <button
          onClick={() => setIsCollapsed(true)}
          className="p-1 rounded-md hover:bg-accent transition-colors"
          aria-label="Collapse sidebar"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <Tabs defaultValue="info" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="info">Product Info</TabsTrigger>
          <TabsTrigger value="gallery">Product Gallery</TabsTrigger>
        </TabsList>

        <TabsContent value="info" className="mt-0">
          <ProductInfoTab />
        </TabsContent>

        <TabsContent value="gallery" className="mt-0">
          <ProductGalleryTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}
