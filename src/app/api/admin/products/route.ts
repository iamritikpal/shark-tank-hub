import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateSlug } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const productData = await request.json()

    // Generate slug from product name
    const slug = generateSlug(productData.name)

    // Create product with images and affiliate links
    const product = await prisma.product.create({
      data: {
        name: productData.name,
        slug,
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
        popularity: 0,
        images: {
          create: productData.imageUrl ? [{
            url: productData.imageUrl,
            alt: productData.name,
            isPrimary: true
          }] : []
        },
        affiliateLinks: {
          create: [
            ...(productData.amazonUrl ? [{
              vendor: 'Amazon',
              url: productData.amazonUrl,
              clicks: 0
            }] : []),
            ...(productData.flipkartUrl ? [{
              vendor: 'Flipkart',
              url: productData.flipkartUrl,
              clicks: 0
            }] : []),
            ...(productData.brandUrl ? [{
              vendor: 'Brand Website',
              url: productData.brandUrl,
              clicks: 0
            }] : [])
          ]
        }
      },
      include: {
        images: true,
        affiliateLinks: true
      }
    })

    return NextResponse.json({ success: true, product })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}
