'use client'

import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white py-20">
      <div className="container mx-auto px-4 text-center">
                      {/* Main Heading */}
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Blog Posts from
                <span className="block text-yellow-300">Shark Tank India</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
                Stay updated with the latest blog posts, insights, and stories from India's most exciting startup show.
              </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/products"
            className="inline-flex items-center px-8 py-4 bg-yellow-400 text-gray-900 rounded-lg hover:bg-yellow-300 transition-colors font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Browse Products
          </Link>
          <Link
            href="/"
            className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold text-lg"
          >
            Read Blog Posts
          </Link>
        </div>
      </div>
    </section>
  )
}
