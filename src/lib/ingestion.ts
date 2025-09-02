import { prisma } from './prisma'
import { CONTENT_SOURCES, ContentSource } from './sources'
import { fetchRSSFeed, parseRSSXMLNode, RSSItem } from './rss'
import { createLLMProvider, LLMConfig } from './llm'
import { generateSlug } from './utils'

export interface IngestionResult {
  success: boolean
  message: string
  newPosts: number
  errors: string[]
}

export interface ProcessedContent {
  title: string
  excerpt: string
  contentMD: string
  sourceUrl: string
  sourceSite: string
  sourceType: string
  tags: string[]
  matchedProduct?: string
}

export class ContentIngestionService {
  private llmProvider: any

  constructor(config: LLMConfig) {
    this.llmProvider = createLLMProvider(config)
  }

  async runIngestion(): Promise<IngestionResult> {
    const result: IngestionResult = {
      success: true,
      message: 'Ingestion completed successfully',
      newPosts: 0,
      errors: []
    }

    const enabledSources = CONTENT_SOURCES.filter(source => source.enabled)
    
    for (const source of enabledSources) {
      try {
        const posts = await this.processSource(source)
        result.newPosts += posts.length
        
        // Store posts in database
        for (const post of posts) {
          await this.storePost(post, source)
        }
        
        console.log(`Processed ${posts.length} posts from ${source.name}`)
      } catch (error) {
        const errorMsg = `Error processing ${source.name}: ${error instanceof Error ? error.message : 'Unknown error'}`
        result.errors.push(errorMsg)
        console.error(errorMsg)
      }
    }

    if (result.errors.length > 0) {
      result.success = false
      result.message = `Ingestion completed with ${result.errors.length} errors`
    }

    return result
  }

  private async processSource(source: ContentSource): Promise<ProcessedContent[]> {
    const posts: ProcessedContent[] = []

    try {
      if (source.type === 'rss') {
        const feed = await this.fetchRSSFeed(source.url)
        
        for (const item of feed.items.slice(0, 5)) { // Limit to 5 items per source
          try {
            const processed = await this.processRSSItem(item, source)
            if (processed) {
              posts.push(processed)
            }
          } catch (error) {
            console.error(`Error processing RSS item: ${error}`)
          }
        }
      }
      // TODO: Add support for other source types (YouTube, LinkedIn, etc.)
    } catch (error) {
      console.error(`Error processing source ${source.name}:`, error)
      throw error
    }

    return posts
  }

  private async fetchRSSFeed(url: string) {
    try {
      // Try browser-style parsing first
      return await fetchRSSFeed(url)
    } catch (error) {
      // Fallback to Node.js parsing
      const response = await fetch(url)
      const text = await response.text()
      return await parseRSSXMLNode(text)
    }
  }

  private async processRSSItem(item: RSSItem, source: ContentSource): Promise<ProcessedContent | null> {
    try {
      // Check if post already exists
      const existingPost = await prisma.post.findFirst({
        where: {
          sourceUrl: item.link
        }
      })

      if (existingPost) {
        return null // Skip if already processed
      }

      // Combine title and description for processing
      const fullContent = `${item.title}. ${item.description}`.trim()
      
      // Generate summary using LLM
      const summary = await this.llmProvider.summarize(fullContent, 300)
      
      // Extract tags
      const tags = await this.llmProvider.extractTags(fullContent)
      
      // Try to match with existing products
      const products = await prisma.product.findMany({
        select: { name: true, brand: true }
      })
      const productNames = products.map((p: { name: string; brand: string }) => p.name)
      const matchedProduct = await this.llmProvider.matchProduct(fullContent, productNames)

      // Create excerpt from summary
      const excerpt = summary.length > 150 ? summary.substring(0, 150) + '...' : summary

      return {
        title: item.title,
        excerpt,
        contentMD: summary,
        sourceUrl: item.link,
        sourceSite: source.name,
        sourceType: source.type,
        tags: tags.length > 0 ? tags : source.tags,
        matchedProduct: matchedProduct || undefined
      }
    } catch (error) {
      console.error(`Error processing RSS item ${item.title}:`, error)
      return null
    }
  }

  private async storePost(content: ProcessedContent, source: ContentSource) {
    try {
      const slug = generateSlug(content.title)
      
      // Check for slug conflicts
      let finalSlug = slug
      let counter = 1
      while (await prisma.post.findUnique({ where: { slug: finalSlug } })) {
        finalSlug = `${slug}-${counter}`
        counter++
      }

      const postData: any = {
        title: content.title,
        slug: finalSlug,
        excerpt: content.excerpt,
        contentMD: content.contentMD,
        sourceUrl: content.sourceUrl,
        sourceSite: content.sourceSite,
        sourceType: content.sourceType,
        tags: content.tags,
        status: 'DRAFT' as const
      }

      // If product matched, create relationship
      if (content.matchedProduct) {
        const product = await prisma.product.findFirst({
          where: { name: content.matchedProduct }
        })
        
        if (product) {
          postData.products = {
            connect: [{ id: product.id }]
          }
        }
      }

      await prisma.post.create({
        data: postData
      })

      console.log(`Stored new post: ${content.title}`)
    } catch (error) {
      console.error(`Error storing post ${content.title}:`, error)
      throw error
    }
  }
}

// Factory function to create ingestion service
export function createIngestionService(): ContentIngestionService {
  const config: LLMConfig = {
    provider: (process.env.LLM_PROVIDER as 'openai' | 'groq' | 'fake') || 'fake',
    apiKey: process.env.LLM_API_KEY,
    model: process.env.LLM_MODEL || 'gpt-3.5-turbo'
  }

  return new ContentIngestionService(config)
}
