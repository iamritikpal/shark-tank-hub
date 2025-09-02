import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    // Parse query parameters
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const season = searchParams.get('season')
    const featured = searchParams.get('featured') === 'true'
    const limit = parseInt(searchParams.get('limit') || '20')
    const sort = searchParams.get('sort') || 'popularity'
    const page = parseInt(searchParams.get('page') || '1')
    const offset = (page - 1) * limit

    // Build where clause
    const where: any = {}
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
        { shortDesc: { contains: search, mode: 'insensitive' } },
        { tags: { hasSome: [search] } }
      ]
    }
    
    if (category && category !== 'all') {
      where.category = category
    }
    
    if (season && season !== 'all') {
      where.season = parseInt(season)
    }
    
    if (featured) {
      where.popularity = { gte: 80 }
    }

    // Build order by clause
    let orderBy: any = {}
    switch (sort) {
      case 'price':
        orderBy.priceINR = 'asc'
        break
      case 'rating':
        orderBy.rating = 'desc'
        break
      case 'newest':
        orderBy.createdAt = 'desc'
        break
      case 'popularity':
      default:
        orderBy.popularity = 'desc'
        break
    }

    // Fetch products
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: offset,
        take: limit,
        include: {
          images: {
            orderBy: { sortIndex: 'asc' }
          },
          affiliateLinks: true
        }
      }),
      prisma.product.count({ where })
    ])

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
