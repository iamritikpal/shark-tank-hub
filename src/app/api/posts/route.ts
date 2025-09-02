import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    // Parse query parameters
    const status = searchParams.get('status')
    const category = searchParams.get('category')
    const season = searchParams.get('season')
    const source = searchParams.get('source')
    const limit = parseInt(searchParams.get('limit') || '20')
    const page = parseInt(searchParams.get('page') || '1')
    const offset = (page - 1) * limit

    // Build where clause
    const where: any = {}
    
    if (status) {
      where.status = status.toUpperCase()
    }
    
    if (category && category !== 'all') {
      where.products = {
        some: {
          category: category
        }
      }
    }
    
    if (season && season !== 'all') {
      where.products = {
        some: {
          season: parseInt(season)
        }
      }
    }
    
    if (source && source !== 'all') {
      where.sourceType = source
    }

    // Fetch posts
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: offset,
        take: limit,
        select: {
          id: true,
          title: true,
          slug: true,
          excerpt: true,
          sourceUrl: true,
          sourceSite: true,
          sourceType: true,
          tags: true,
          createdAt: true,
          products: {
            select: {
              name: true,
              slug: true
            }
          }
        }
      }),
      prisma.post.count({ where })
    ])

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}
