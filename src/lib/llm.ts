export interface LLMProvider {
  summarize(content: string, maxLength?: number): Promise<string>
  extractTags(content: string): Promise<string[]>
  matchProduct(content: string, products: string[]): Promise<string | null>
}

export interface LLMConfig {
  provider: 'openai' | 'groq' | 'fake'
  apiKey?: string
  model?: string
}

// Fake LLM provider for development and testing
export class FakeLLMProvider implements LLMProvider {
  async summarize(content: string, maxLength: number = 200): Promise<string> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Simple summarization logic
    const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0)
    const summary = sentences.slice(0, 2).join('. ')
    
    return summary.length > maxLength 
      ? summary.substring(0, maxLength - 3) + '...'
      : summary
  }

  async extractTags(content: string): Promise<string[]> {
    await new Promise(resolve => setTimeout(resolve, 50))
    
    // Simple tag extraction based on common keywords
    const keywords = [
      'technology', 'startup', 'innovation', 'beauty', 'fashion', 'health',
      'fitness', 'automotive', 'fintech', 'healthcare', 'sustainability',
      'digital', 'business', 'entrepreneurship', 'wellness', 'lifestyle'
    ]
    
    const contentLower = content.toLowerCase()
    return keywords.filter(keyword => contentLower.includes(keyword)).slice(0, 5)
  }

  async matchProduct(content: string, products: string[]): Promise<string | null> {
    await new Promise(resolve => setTimeout(resolve, 75))
    
    // Simple product matching based on brand names
    const contentLower = content.toLowerCase()
    
    for (const product of products) {
      if (contentLower.includes(product.toLowerCase())) {
        return product
      }
    }
    
    return null
  }
}

// OpenAI provider
export class OpenAIProvider implements LLMProvider {
  private apiKey: string
  private model: string

  constructor(apiKey: string, model: string = 'gpt-3.5-turbo') {
    this.apiKey = apiKey
    this.model = model
  }

  async summarize(content: string, maxLength: number = 200): Promise<string> {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: `You are a content summarizer. Create a concise summary of the given content in ${maxLength} characters or less. Focus on key points and maintain factual accuracy.`
            },
            {
              role: 'user',
              content: content
            }
          ],
          max_tokens: 150,
          temperature: 0.3,
        }),
      })

      const data = await response.json()
      return data.choices[0]?.message?.content?.trim() || 'Summary unavailable'
    } catch (error) {
      console.error('OpenAI API error:', error)
      throw new Error('Failed to generate summary')
    }
  }

  async extractTags(content: string): Promise<string[]> {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: 'Extract 3-5 relevant tags from the content. Return only the tags separated by commas, no explanations.'
            },
            {
              role: 'user',
              content: content
            }
          ],
          max_tokens: 50,
          temperature: 0.1,
        }),
      })

      const data = await response.json()
      const tagsText = data.choices[0]?.message?.content?.trim() || ''
      return tagsText.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
    } catch (error) {
      console.error('OpenAI API error:', error)
      throw new Error('Failed to extract tags')
    }
  }

  async matchProduct(content: string, products: string[]): Promise<string | null> {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: `Given the content and a list of products, determine if any product is mentioned or related. Return the exact product name if found, or "null" if no match. Products: ${products.join(', ')}`
            },
            {
              role: 'user',
              content: content
            }
          ],
          max_tokens: 50,
          temperature: 0.1,
        }),
      })

      const data = await response.json()
      const result = data.choices[0]?.message?.content?.trim() || 'null'
      return result === 'null' ? null : result
    } catch (error) {
      console.error('OpenAI API error:', error)
      throw new Error('Failed to match product')
    }
  }
}

// Factory function to create LLM provider
export function createLLMProvider(config: LLMConfig): LLMProvider {
  switch (config.provider) {
    case 'openai':
      if (!config.apiKey) {
        throw new Error('OpenAI API key is required')
      }
      return new OpenAIProvider(config.apiKey, config.model)
    case 'groq':
      // TODO: Implement Groq provider
      throw new Error('Groq provider not yet implemented')
    case 'fake':
    default:
      return new FakeLLMProvider()
  }
}
