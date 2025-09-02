export interface RSSItem {
  title: string
  link: string
  description: string
  pubDate: string
  guid?: string
  author?: string
  category?: string[]
}

export interface RSSFeed {
  title: string
  description: string
  link: string
  items: RSSItem[]
  lastBuildDate?: string
}

export async function fetchRSSFeed(url: string): Promise<RSSFeed> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'SharkTankHub/1.0 (Content Ingestion Bot)',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch RSS feed: ${response.status}`)
    }

    const text = await response.text()
    return parseRSSXML(text)
  } catch (error) {
    console.error(`Error fetching RSS feed from ${url}:`, error)
    throw error
  }
}

function parseRSSXML(xml: string): RSSFeed {
  const parser = new DOMParser()
  const doc = parser.parseFromString(xml, 'text/xml')
  
  // Handle parsing errors
  const parseError = doc.querySelector('parsererror')
  if (parseError) {
    throw new Error('Failed to parse RSS XML')
  }

  const channel = doc.querySelector('channel')
  if (!channel) {
    throw new Error('No channel element found in RSS')
  }

  const title = channel.querySelector('title')?.textContent || ''
  const description = channel.querySelector('description')?.textContent || ''
  const link = channel.querySelector('link')?.textContent || ''
  const lastBuildDate = channel.querySelector('lastBuildDate')?.textContent

  const items: RSSItem[] = []
  const itemElements = channel.querySelectorAll('item')

  itemElements.forEach(item => {
    const title = item.querySelector('title')?.textContent || ''
    const link = item.querySelector('link')?.textContent || ''
    const description = item.querySelector('description')?.textContent || ''
    const pubDate = item.querySelector('pubDate')?.textContent || ''
    const guid = item.querySelector('guid')?.textContent
    const author = item.querySelector('author')?.textContent

    const categories: string[] = []
    const categoryElements = item.querySelectorAll('category')
    categoryElements.forEach(cat => {
      const categoryText = cat.textContent
      if (categoryText) {
        categories.push(categoryText.trim())
      }
    })

    items.push({
      title: title.trim(),
      link: link.trim(),
      description: description.trim(),
      pubDate: pubDate.trim(),
      guid,
      author,
      category: categories
    })
  })

  return {
    title: title.trim(),
    description: description.trim(),
    link: link.trim(),
    items,
    lastBuildDate
  }
}

// Fallback parser for environments without DOMParser (like Node.js)
export async function parseRSSXMLNode(xml: string): Promise<RSSFeed> {
  // Simple regex-based parsing as fallback
  const titleMatch = xml.match(/<title[^>]*>([^<]+)<\/title>/i)
  const descriptionMatch = xml.match(/<description[^>]*>([^<]+)<\/description>/i)
  const linkMatch = xml.match(/<link[^>]*>([^<]+)<\/link>/i)
  
  const title = titleMatch ? titleMatch[1].trim() : ''
  const description = descriptionMatch ? descriptionMatch[1].trim() : ''
  const link = linkMatch ? linkMatch[1].trim() : ''

  // Extract items using regex
  const itemRegex = /<item[^>]*>([\s\S]*?)<\/item>/gi
  const items: RSSItem[] = []
  let itemMatch

  while ((itemMatch = itemRegex.exec(xml)) !== null) {
    const itemXml = itemMatch[1]
    
    const itemTitleMatch = itemXml.match(/<title[^>]*>([^<]+)<\/title>/i)
    const itemLinkMatch = itemXml.match(/<link[^>]*>([^<]+)<\/link>/i)
    const itemDescMatch = itemXml.match(/<description[^>]*>([^<]+)<\/description>/i)
    const itemDateMatch = itemXml.match(/<pubDate[^>]*>([^<]+)<\/pubDate>/i)
    
    if (itemTitleMatch && itemLinkMatch) {
      items.push({
        title: itemTitleMatch[1].trim(),
        link: itemLinkMatch[1].trim(),
        description: itemDescMatch ? itemDescMatch[1].trim() : '',
        pubDate: itemDateMatch ? itemDateMatch[1].trim() : ''
      })
    }
  }

  return {
    title,
    description,
    link,
    items
  }
}

export function isRSSFeed(url: string): boolean {
  return url.includes('/feed') || 
         url.includes('/rss') || 
         url.includes('.xml') ||
         url.includes('feedburner.com')
}
