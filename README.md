# Shark Tank India Affiliate Hub

A production-ready content + commerce platform that surfaces Shark Tank India products and routes users to buy them via affiliate links. Built with Next.js 14, TypeScript, and modern web technologies.

## 🚀 Features

- **Two-Column Layout**: Main content area with right sidebar containing Product Info and Product Gallery tabs
- **Auto-Content Pipeline**: Legal content ingestion from RSS feeds, YouTube, LinkedIn, and other sources
- **Product Management**: Complete product catalog with affiliate links, images, and metadata
- **Content Moderation**: Admin panel for approving/rejecting auto-generated posts
- **Affiliate Tracking**: Click tracking and UTM parameter management
- **Responsive Design**: Mobile-first design with collapsible sidebar
- **SEO Optimized**: Structured data, meta tags, and sitemap generation

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Prisma + SQLite (local) / PostgreSQL (production)
- **State Management**: TanStack Query (React Query)
- **Authentication**: NextAuth.js
- **Content Ingestion**: RSS parsing + LLM summarization
- **Deployment**: Vercel with CRON jobs

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone <repository-url>
cd sharktank-hub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file and configure it:

```bash
cp env.example .env.local
```

Edit `.env.local` with your configuration:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
UPLOADTHING_SECRET="your-uploadthing-secret"
UPLOADTHING_APP_ID="your-uploadthing-app-id"
ANALYTICS_PROVIDER="plausible|ga|none"
LLM_PROVIDER="openai|groq|fake"
LLM_API_KEY="your-llm-api-key"
VERCEL=1
```

### 4. Set up the database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed with sample data
npm run db:seed
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
sharktank-hub/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   ├── admin/             # Admin panel
│   │   ├── products/          # Products pages
│   │   ├── posts/             # Blog posts
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── admin/            # Admin-specific components
│   │   ├── tabs/             # Sidebar tab components
│   │   └── ...               # Other components
│   └── lib/                  # Utility functions and configurations
│       ├── prisma.ts         # Database client
│       ├── ingestion.ts      # Content ingestion service
│       ├── llm.ts            # LLM provider interface
│       ├── sources.ts        # Content source registry
│       └── utils.ts          # Common utilities
├── prisma/                   # Database schema and migrations
├── public/                   # Static assets
├── vercel.json              # Vercel configuration
└── package.json             # Dependencies and scripts
```

## 🔧 Configuration

### Content Sources

Edit `src/lib/sources.ts` to add or modify RSS feeds and other content sources:

```typescript
export const CONTENT_SOURCES: ContentSource[] = [
  {
    id: 'techcrunch',
    name: 'TechCrunch',
    type: 'rss',
    url: 'https://techcrunch.com/feed/',
    enabled: true,
    rateLimit: 10,
    tags: ['technology', 'startups', 'innovation']
  },
  // Add more sources...
]
```

### LLM Provider

Configure your preferred LLM provider in the environment variables:

- **Fake**: Development/testing with mock responses
- **OpenAI**: GPT models via OpenAI API
- **Groq**: Fast inference via Groq API

### Analytics

Choose your analytics provider:

- **None**: No analytics
- **Plausible**: Privacy-focused analytics
- **Google Analytics**: Traditional GA tracking

## 📊 Content Ingestion

The platform automatically ingests content from configured sources:

1. **Fetch**: RSS feeds and other sources are polled regularly
2. **Parse**: Content is extracted and deduplicated
3. **Summarize**: LLM generates summaries and extracts tags
4. **Match**: Products are automatically associated with content
5. **Moderate**: Content awaits admin approval before publishing

### Manual Ingestion

Trigger content ingestion manually from the admin panel or via API:

```bash
curl -X POST http://localhost:3000/api/ingest/run
```

### CRON Jobs

In production, content ingestion runs automatically via Vercel CRON:

```json
{
  "crons": [
    {
      "path": "/api/ingest/run",
      "schedule": "0 2 * * *"
    }
  ]
}
```

## 🎨 Customization

### Styling

The app uses Tailwind CSS with a custom design system. Modify colors, spacing, and components in:

- `tailwind.config.js` - Tailwind configuration
- `src/components/ui/` - Base UI components
- `src/app/globals.css` - Global styles

### Components

All components are built with shadcn/ui primitives and can be customized:

- Modify existing components in `src/components/`
- Create new components following the established patterns
- Use the utility functions in `src/lib/utils.ts`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy automatically on push

### Other Platforms

The app can be deployed to any platform supporting Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📝 Legal & Compliance

### Affiliate Disclosure

The platform includes prominent affiliate disclosures on all pages to comply with FTC guidelines and international regulations.

### Trademark Disclaimer

"Shark Tank India" is a registered trademark. The platform includes disclaimers to avoid infringement issues.

### Content Ethics

- **No Scraping**: Only fetches publicly available RSS feeds and APIs
- **Source Attribution**: Always links to original content
- **Rate Limiting**: Respects source rate limits
- **Robots.txt**: Follows web crawling best practices

## 🧪 Testing

Run the test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## 📚 API Documentation

### Products API

```typescript
GET /api/products
Query params:
- search: string
- category: string
- season: number
- sort: 'popularity' | 'price' | 'rating' | 'newest'
- page: number
- limit: number
```

### Posts API

```typescript
GET /api/posts
Query params:
- status: 'DRAFT' | 'PUBLISHED' | 'REJECTED'
- category: string
- season: number
- source: string
```

### Affiliate Tracking

```typescript
GET /api/track/affiliate
Query params:
- aid: string (affiliate ID)
- pid: string (product ID)
- to: string (redirect URL)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

- Create an issue in the GitHub repository
- Check the documentation in this README
- Review the code comments for implementation details

## 🔮 Roadmap

- [ ] User authentication and profiles
- [ ] Wishlist functionality
- [ ] Product comparison tools
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced content filtering
- [ ] Social media integration

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Database ORM by [Prisma](https://www.prisma.io/)

---

**Note**: This is an independent affiliate marketing platform and is not affiliated with, endorsed by, or sponsored by Sony Pictures Networks India or the Shark Tank India show.
