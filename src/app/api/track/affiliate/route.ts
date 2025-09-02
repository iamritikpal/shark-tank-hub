import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const affiliateId = searchParams.get('aid')
    const productId = searchParams.get('pid')
    const redirectUrl = searchParams.get('to')
    const referer = request.headers.get('referer') || ''
    const userAgent = request.headers.get('user-agent') || ''

    // Validate required parameters
    if (!affiliateId || !redirectUrl) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      )
    }

    // Record the click event
    try {
      await prisma.clickEvent.create({
        data: {
          type: 'affiliate_click',
          productId: productId || null,
          affiliateId,
          ref: referer,
          userAgent
        }
      })
    } catch (error) {
      console.error('Failed to record click event:', error)
      // Don't fail the redirect if tracking fails
    }

    // Update affiliate link click count
    try {
      await prisma.affiliateLink.update({
        where: { id: affiliateId },
        data: {
          clicks: {
            increment: 1
          },
          lastCheckedAt: new Date()
        }
      })
    } catch (error) {
      console.error('Failed to update affiliate link clicks:', error)
      // Don't fail the redirect if update fails
    }

    // Add UTM parameters for tracking
    const url = new URL(redirectUrl)
    url.searchParams.set('utm_source', 'sharktankhub')
    url.searchParams.set('utm_medium', 'affiliate')
    url.searchParams.set('utm_campaign', 'sharktank')
    
    if (productId) {
      url.searchParams.set('utm_content', productId)
    }

    // Redirect to the vendor URL
    return NextResponse.redirect(url.toString(), 302)
  } catch (error) {
    console.error('Affiliate tracking error:', error)
    
    return NextResponse.json(
      {
        error: 'Tracking failed',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
