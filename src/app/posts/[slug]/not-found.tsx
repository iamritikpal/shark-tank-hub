import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <FileText className="w-24 h-24 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
          <p className="text-xl text-muted-foreground mb-8">
            The blog post you're looking for doesn't exist or has been removed.
          </p>
        </div>
        
        <div className="space-y-4">
          <Link
            href="/posts"
            className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Posts</span>
          </Link>
          
          <div className="text-sm text-muted-foreground">
            <p>Or check out our latest posts on the homepage</p>
            <Link href="/" className="text-primary hover:underline">
              Go to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
