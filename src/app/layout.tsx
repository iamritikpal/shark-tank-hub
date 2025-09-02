import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Shark Tank India Hub - Latest News & Products',
  description: 'Stay updated with the latest news, updates, and products from Shark Tank India. Discover innovative startups and shop the best products with affiliate deals.',
  keywords: 'Shark Tank India, latest news, products, affiliate, deals, startups, innovation, updates',
  authors: [{ name: 'Shark Tank Hub Team' }],
  openGraph: {
    title: 'Shark Tank India Hub - Latest News & Products',
    description: 'Stay updated with the latest news, updates, and products from Shark Tank India',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shark Tank India Hub - Latest News & Products',
    description: 'Stay updated with the latest news, updates, and products from Shark Tank India',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          <div className="min-h-screen bg-background">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
