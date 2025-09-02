export interface ContentSource {
  id: string
  name: string
  type: 'rss' | 'youtube' | 'linkedin' | 'press' | 'x'
  url: string
  enabled: boolean
  lastChecked?: Date
  rateLimit: number // requests per hour
  tags: string[]
}

export const CONTENT_SOURCES: ContentSource[] = [
  // RSS Feeds
  {
    id: 'techcrunch',
    name: 'TechCrunch',
    type: 'rss',
    url: 'https://techcrunch.com/feed/',
    enabled: true,
    rateLimit: 10,
    tags: ['technology', 'startups', 'innovation']
  },
  {
    id: 'yourstory',
    name: 'YourStory',
    type: 'rss',
    url: 'https://yourstory.com/feed/',
    enabled: true,
    rateLimit: 10,
    tags: ['startups', 'entrepreneurship', 'business']
  },
  {
    id: 'vogue-india',
    name: 'Vogue India',
    type: 'rss',
    url: 'https://www.vogue.in/feed/',
    enabled: true,
    rateLimit: 5,
    tags: ['fashion', 'beauty', 'lifestyle']
  },
  {
    id: 'business-standard',
    name: 'Business Standard',
    type: 'rss',
    url: 'https://www.business-standard.com/rss/',
    enabled: true,
    rateLimit: 15,
    tags: ['business', 'finance', 'economy']
  },
  {
    id: 'autocar-india',
    name: 'Autocar India',
    type: 'rss',
    url: 'https://www.autocarindia.com/rss/',
    enabled: true,
    rateLimit: 8,
    tags: ['automotive', 'cars', 'technology']
  },
  {
    id: 'beautypedia',
    name: 'BeautyPedia',
    type: 'rss',
    url: 'https://beautypedia.com/feed/',
    enabled: true,
    rateLimit: 6,
    tags: ['beauty', 'skincare', 'cosmetics']
  },
  {
    id: 'sleep-foundation',
    name: 'Sleep Foundation',
    type: 'rss',
    url: 'https://www.sleepfoundation.org/feed',
    enabled: true,
    rateLimit: 4,
    tags: ['health', 'sleep', 'wellness']
  },
  {
    id: 'jewelry-news',
    name: 'Jewelry News',
    type: 'rss',
    url: 'https://jewelrynews.com/feed/',
    enabled: true,
    rateLimit: 5,
    tags: ['jewelry', 'luxury', 'fashion']
  },
  {
    id: 'healthcare-it',
    name: 'Healthcare IT News',
    type: 'rss',
    url: 'https://www.healthcareitnews.com/rss.xml',
    enabled: true,
    rateLimit: 6,
    tags: ['healthcare', 'technology', 'digital']
  },
  {
    id: 'fintech-news',
    name: 'Fintech News',
    type: 'rss',
    url: 'https://fintechnews.in/feed/',
    enabled: true,
    rateLimit: 8,
    tags: ['fintech', 'payments', 'financial']
  },
  {
    id: 'sustainability-mag',
    name: 'Sustainability Magazine',
    type: 'rss',
    url: 'https://sustainability.com/feed/',
    enabled: true,
    rateLimit: 4,
    tags: ['sustainability', 'environment', 'green']
  }
]

export function getEnabledSources(): ContentSource[] {
  return CONTENT_SOURCES.filter(source => source.enabled)
}

export function getSourceById(id: string): ContentSource | undefined {
  return CONTENT_SOURCES.find(source => source.id === id)
}

export function updateSourceLastChecked(id: string): void {
  const source = CONTENT_SOURCES.find(s => s.id === id)
  if (source) {
    source.lastChecked = new Date()
  }
}
