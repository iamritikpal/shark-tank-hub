import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateSlug } from '@/lib/utils'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const productData = await request.json()
    const productId = params.id

    // Generate new slug if name changed
    const existingProduct = await prisma.product.findUnique({
      where: { id: productId }
    })

    const slug = existingProduct?.name !== productData.name 
      ? generateSlug(productData.name)
      : existingProduct?.slug

    // Update product
    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        name: productData.name,
        slug: slug || existingProduct?.slug,
        brand: productData.brand,
        shortDesc: productData.shortDesc,
        longDesc: productData.longDesc || '',
        category: productData.category,
        season: productData.season,
        episode: productData.episode,
        sharks: productData.sharks || '',
        priceINR: productData.priceINR,
        rating: productData.rating,
        availability: productData.availability,
        tags: productData.tags || '',
      },
      include: {
        images: true,
        affiliateLinks: true
      }
    })

    // Update or create images
    if (productData.imageUrl) {
      // Delete existing images
      await prisma.productImage.deleteMany({
        where: { productId }
      })

      // Create new image
      await prisma.productImage.create({
        data: {
          url: productData.imageUrl,
          alt: productData.name,
          isPrimary: true,
          productId
        }
      })
    }

    // Update affiliate links
    // Delete existing links
    await prisma.affiliateLink.deleteMany({
      where: { productId }
    })

    // Create new links
    const affiliateLinks = []
    if (productData.amazonUrl) {
      affiliateLinks.push({
        vendor: 'Amazon',
        url: productData.amazonUrl,
        clicks: 0,
        productId
      })
    }
    if (productData.flipkartUrl) {
      affiliateLinks.push({
        vendor: 'Flipkart',
        url: productData.flipkartUrl,
        clicks: 0,
        productId
      })
    }
    if (productData.brandUrl) {
      affiliateLinks.push({
        vendor: 'Brand Website',
        url: productData.brandUrl,
        clicks: 0,
        productId
      })
    }

    if (affiliateLinks.length > 0) {
      await prisma.affiliateLink.createMany({
        data: affiliateLinks
      })
    }

    return NextResponse.json({ success: true, product: updatedProduct })
  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const productId = params.id

    // Delete product (cascading will handle related records)
    await prisma.product.delete({
      where: { id: productId }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    )
  }
}
