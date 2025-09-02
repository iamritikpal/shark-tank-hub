import { NextRequest, NextResponse } from 'next/server'
import { createIngestionService } from '@/lib/ingestion'

export async function GET(request: NextRequest) {
  try {
    // Check if this is a legitimate cron request (basic security)
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    console.log('Starting content ingestion...')
    
    const ingestionService = createIngestionService()
    const result = await ingestionService.runIngestion()
    
    console.log('Content ingestion completed:', result)
    
    return NextResponse.json({
      success: true,
      message: result.message,
      newPosts: result.newPosts,
      errors: result.errors,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Content ingestion failed:', error)
    
    return NextResponse.json(
      {
        success: false,
        message: 'Content ingestion failed',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}

// Allow POST for manual triggering
export async function POST(request: NextRequest) {
  try {
    // Check if user is authenticated and has admin role
    // TODO: Implement proper authentication check
    
    console.log('Manual content ingestion triggered...')
    
    const ingestionService = createIngestionService()
    const result = await ingestionService.runIngestion()
    
    console.log('Manual content ingestion completed:', result)
    
    return NextResponse.json({
      success: true,
      message: result.message,
      newPosts: result.newPosts,
      errors: result.errors,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Manual content ingestion failed:', error)
    
    return NextResponse.json(
      {
        success: false,
        message: 'Manual content ingestion failed',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}
