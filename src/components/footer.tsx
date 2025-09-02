export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-6">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-2">Shark Tank India Affiliate Hub</h3>
            <p className="text-gray-400">
              Discover and shop the best products from Shark Tank India
            </p>
          </div>

          {/* Legal Disclaimers */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <div className="bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Affiliate Disclosure</h4>
              <p className="text-sm text-gray-300">
                This website contains affiliate links. We may earn a commission when you make a purchase through these links at no additional cost to you. This helps support our website and allows us to continue providing valuable content about Shark Tank India products.
              </p>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Trademark Disclaimer</h4>
              <p className="text-sm text-gray-300">
                "Shark Tank" is a registered trademark of Sony Pictures Television Inc. This website is not affiliated with, endorsed by, or sponsored by Sony Pictures Television Inc. or the Shark Tank television show. We are an independent affiliate marketing platform focused on products that have appeared on Shark Tank India.
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-6">
            <p className="text-gray-400 text-sm">
              © 2024 Shark Tank India Affiliate Hub. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
