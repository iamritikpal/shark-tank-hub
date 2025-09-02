import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create sample products
  const products = [
    {
      name: "Boat Smartwatch",
      slug: "boat-smartwatch",
      brand: "Boat",
      shortDesc: "Premium smartwatch with health tracking features",
      longDesc: "A feature-rich smartwatch that monitors heart rate, sleep patterns, and provides notifications. Water-resistant and long battery life.",
      category: "Electronics",
      season: 1,
      episode: 3,
      sharks: "Aman Gupta, Namita Thapar",
      priceINR: 2999,
      rating: 4.2,
      availability: "In Stock",
      tags: "smartwatch, health, fitness",
      popularity: 85
    },
    {
      name: "Sugar Cosmetics Lipstick",
      slug: "sugar-cosmetics-lipstick",
      brand: "Sugar Cosmetics",
      shortDesc: "Long-lasting matte lipstick in vibrant shades",
      longDesc: "Professional-grade matte lipstick that stays put for up to 8 hours. Available in 20+ shades, cruelty-free and vegan.",
      category: "Beauty",
      season: 2,
      episode: 7,
      sharks: "Vineeta Singh, Ghazal Alagh",
      priceINR: 999,
      rating: 4.5,
      availability: "In Stock",
      tags: "cosmetics, lipstick, beauty",
      popularity: 92
    },
    {
      name: "Mamaearth Face Wash",
      slug: "mamaearth-face-wash",
      brand: "Mamaearth",
      shortDesc: "Natural face wash with activated charcoal",
      longDesc: "Gentle yet effective face wash made with natural ingredients. Removes impurities and excess oil without drying skin.",
      category: "Beauty",
      season: 1,
      episode: 5,
      sharks: "Ghazal Alagh, Vineeta Singh",
      priceINR: 399,
      rating: 4.3,
      availability: "In Stock",
      tags: "skincare, natural, face-wash",
      popularity: 78
    },
    {
      name: "Lenskart Eyeglasses",
      slug: "lenskart-eyeglasses",
      brand: "Lenskart",
      shortDesc: "Trendy prescription and fashion eyewear",
      longDesc: "Affordable, stylish eyewear with home trial service. Wide range of frames and lenses for all prescriptions.",
      category: "Fashion",
      season: 2,
      episode: 4,
      sharks: "Peyush Bansal, Aman Gupta",
      priceINR: 1499,
      rating: 4.4,
      availability: "In Stock",
      tags: "eyewear, fashion, prescription",
      popularity: 88
    },
    {
      name: "Wakefit Mattress",
      slug: "wakefit-mattress",
      brand: "Wakefit",
      shortDesc: "Orthopedic memory foam mattress",
      longDesc: "Premium memory foam mattress designed for optimal sleep posture. 100-night trial and 10-year warranty.",
      category: "Home & Living",
      season: 1,
      episode: 8,
      sharks: "Anupam Mittal, Ashneer Grover",
      priceINR: 8999,
      rating: 4.6,
      availability: "In Stock",
      tags: "mattress, sleep, home",
      popularity: 95
    },
    {
      name: "CaratLane Jewelry",
      slug: "caratlane-jewelry",
      brand: "CaratLane",
      shortDesc: "Designer jewelry with lab-grown diamonds",
      longDesc: "Exquisite jewelry collection featuring lab-grown diamonds and precious metals. Customizable designs and lifetime exchange.",
      category: "Jewelry",
      season: 2,
      episode: 9,
      sharks: "Namita Thapar, Vineeta Singh",
      priceINR: 15999,
      rating: 4.7,
      availability: "In Stock",
      tags: "jewelry, diamonds, luxury",
      popularity: 89
    },
    {
      name: "Nykaa Beauty Products",
      slug: "nykaa-beauty-products",
      brand: "Nykaa",
      shortDesc: "Curated beauty and wellness products",
      longDesc: "Comprehensive beauty platform offering authentic products from international and Indian brands. Expert beauty advice included.",
      category: "Beauty",
      season: 1,
      episode: 2,
      sharks: "Falguni Nayar, Ghazal Alagh",
      priceINR: 599,
      rating: 4.5,
      availability: "In Stock",
      tags: "beauty, wellness, cosmetics",
      popularity: 91
    },
    {
      name: "Pristyn Care Medical",
      slug: "pristyn-care-medical",
      brand: "Pristyn Care",
      shortDesc: "Advanced medical procedures and treatments",
      longDesc: "Specialized healthcare services with modern technology and expert doctors. Home care and follow-up included.",
      category: "Healthcare",
      season: 2,
      episode: 6,
      sharks: "Dr. Harsh Vardhan, Anupam Mittal",
      priceINR: 25000,
      rating: 4.4,
      availability: "Available",
      tags: "healthcare, medical, treatment",
      popularity: 76
    },
    {
      name: "Spinny Used Cars",
      slug: "spinny-used-cars",
      brand: "Spinny",
      shortDesc: "Certified pre-owned cars with quality assurance",
      longDesc: "Trusted platform for buying and selling used cars. 140-point quality check and 5-day return policy.",
      category: "Automotive",
      season: 1,
      episode: 10,
      sharks: "Ashneer Grover, Peyush Bansal",
      priceINR: 500000,
      rating: 4.3,
      availability: "Available",
      tags: "cars, automotive, used-cars",
      popularity: 82
    },
    {
      name: "BharatPe Payment",
      slug: "bharatpe-payment",
      brand: "BharatPe",
      shortDesc: "Digital payment solutions for merchants",
      longDesc: "Comprehensive payment platform for businesses with QR codes, UPI, and business loans. Zero transaction fees.",
      category: "Fintech",
      season: 2,
      episode: 1,
      sharks: "Ashneer Grover, Anupam Mittal",
      priceINR: 0,
      rating: 4.6,
      availability: "Available",
      tags: "fintech, payments, business",
      popularity: 87
    }
  ]

  for (const productData of products) {
    const product = await prisma.product.create({
      data: {
        ...productData,
        images: {
          create: [
            {
              url: `https://picsum.photos/400/400?random=${Math.random()}`,
              alt: `${productData.name} - Main Image`,
              sortIndex: 0
            },
            {
              url: `https://picsum.photos/400/400?random=${Math.random()}`,
              alt: `${productData.name} - Secondary Image`,
              sortIndex: 1
            }
          ]
        },
        affiliateLinks: {
          create: [
            {
              vendor: "Amazon",
              url: `https://amazon.in/dp/${Math.random().toString(36).substring(7)}`,
              clicks: Math.floor(Math.random() * 100)
            },
            {
              vendor: "Flipkart",
              url: `https://flipkart.com/p/${Math.random().toString(36).substring(7)}`,
              clicks: Math.floor(Math.random() * 50)
            },
            {
              vendor: "Brand",
              url: `https://${productData.brand.toLowerCase()}.com/product/${productData.slug}`,
              clicks: Math.floor(Math.random() * 30)
            }
          ]
        }
      }
    })
    console.log(`Created product: ${product.name}`)
  }

  // Create sample posts
  const posts = [
    {
      title: "Boat Smartwatch: Revolutionizing Fitness Tracking in India",
      slug: "boat-smartwatch-fitness-tracking",
      excerpt: "How Boat's smartwatch is changing the game for fitness enthusiasts across India",
      contentMD: "The Boat smartwatch has emerged as a game-changer in the Indian fitness wearables market...",
      sourceUrl: "", // Removed problematic URL
      sourceSite: "Boat Lifestyle",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "smartwatch, fitness, technology",
      products: {
        connect: [{ slug: "boat-smartwatch" }]
      }
    },
    {
      title: "Sugar Cosmetics: Empowering Women Through Beauty",
      slug: "sugar-cosmetics-women-empowerment",
      excerpt: "The story behind Sugar Cosmetics and its mission to democratize beauty",
      contentMD: "Sugar Cosmetics has been at the forefront of the beauty revolution in India...",
      sourceUrl: "", // Removed problematic URL
      sourceSite: "Sugar Cosmetics",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "beauty, empowerment, cosmetics",
      products: {
        connect: [{ slug: "sugar-cosmetics-lipstick" }]
      }
    },
    {
      title: "Mamaearth: Natural Skincare Goes Mainstream",
      slug: "mamaearth-natural-skincare",
      excerpt: "How Mamaearth is making natural skincare accessible to everyone",
      contentMD: "The demand for natural skincare products has skyrocketed in recent years...",
      sourceUrl: "", // Removed problematic URL
      sourceSite: "Mamaearth",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "skincare, natural, beauty",
      products: {
        connect: [{ slug: "mamaearth-face-wash" }]
      }
    },
    {
      title: "Lenskart: Disrupting the Eyewear Industry",
      slug: "lenskart-eyewear-disruption",
      excerpt: "Lenskart's innovative approach to making eyewear affordable and accessible",
      contentMD: "The traditional eyewear industry has long been dominated by expensive options...",
      sourceUrl: "", // Removed problematic URL
      sourceSite: "Lenskart",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "eyewear, innovation, fashion",
      products: {
        connect: [{ slug: "lenskart-eyeglasses" }]
      }
    },
    {
      title: "Wakefit: Sleep Science Meets Comfort",
      slug: "wakefit-sleep-science",
      excerpt: "Understanding the science behind Wakefit's revolutionary mattress technology",
      contentMD: "Quality sleep is fundamental to our health and well-being...",
      sourceUrl: "", // Removed problematic URL
      sourceSite: "Wakefit",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "sleep, technology, health",
      products: {
        connect: [{ slug: "wakefit-mattress" }]
      }
    },
    {
      title: "CaratLane: Lab-Grown Diamonds Changing the Game",
      slug: "caratlane-lab-grown-diamonds",
      excerpt: "How CaratLane is making luxury jewelry accessible with sustainable practices",
      contentMD: "The jewelry industry is undergoing a significant transformation...",
      sourceUrl: "", // Removed problematic URL
      sourceSite: "CaratLane",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "jewelry, sustainability, luxury",
      products: {
        connect: [{ slug: "caratlane-jewelry" }]
      }
    },
    {
      title: "Nykaa: The Beauty Revolution in India",
      slug: "nykaa-beauty-revolution",
      excerpt: "How Nykaa transformed the beauty retail landscape in India",
      contentMD: "Nykaa has revolutionized the way Indians shop for beauty products...",
      sourceUrl: "", // Removed problematic URL
      sourceSite: "Nykaa",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "beauty, ecommerce, retail",
      products: {
        connect: [{ slug: "nykaa-beauty-products" }]
      }
    },
    {
      title: "Mamaearth: Sustainable Beauty for the Future",
      slug: "mamaearth-sustainable-beauty",
      excerpt: "Mamaearth's commitment to sustainability and eco-friendly beauty products",
      contentMD: `As consumers become more conscious about their environmental impact, Mamaearth has emerged as a pioneer in the sustainable beauty movement in India. Founded in 2016 by Ghazal Alagh and Varun Alagh, the company has built its entire business model around eco-friendly, toxin-free beauty and personal care products.

**The Sustainability Mission:**
Mamaearth's core philosophy revolves around creating products that are good for both people and the planet. The company has committed to being a plastic-positive brand, meaning it collects and recycles more plastic than it uses in its packaging.

**Key Product Categories:**
1. **Skincare**: Natural face washes, moisturizers, and serums made with ingredients like turmeric, neem, and aloe vera
2. **Hair Care**: Shampoos and conditioners free from harmful chemicals like sulfates and parabens
3. **Baby Care**: Gentle products specifically formulated for sensitive baby skin
4. **Body Care**: Natural soaps, body washes, and lotions

**Innovation in Sustainability:**
Mamaearth has introduced several innovative packaging solutions:
- Plant-based packaging materials
- Refillable containers to reduce waste
- Biodegradable packaging options
- Partnership with recycling organizations

**Market Impact:**
The company's success has inspired other brands to adopt more sustainable practices. Mamaearth has shown that consumers are willing to pay premium prices for products that align with their environmental values.

**Growth and Recognition:**
Mamaearth has experienced rapid growth, expanding its product portfolio and distribution network across India. The company's commitment to sustainability has earned it numerous awards and recognition in the beauty industry.

**Future Vision:**
Looking ahead, Mamaearth aims to become a global leader in sustainable beauty, expanding its reach beyond India while maintaining its commitment to environmental responsibility and product quality.

The company's journey demonstrates that building a successful business around sustainability is not only possible but increasingly necessary in today's environmentally conscious market.`,
      sourceUrl: "", // Removed problematic URL
      sourceSite: "Mamaearth",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "sustainability, beauty, eco-friendly",
      products: {
        connect: [{ slug: "mamaearth-face-wash" }]
      }
    },
    {
      title: "Boat: Audio Innovation in India",
      slug: "boat-audio-innovation",
      excerpt: "Boat's journey in revolutionizing audio technology for Indian consumers",
      contentMD: `Boat has become synonymous with quality audio products in India, representing a remarkable success story of how an Indian brand can compete with global giants in the consumer electronics space.

Founded in 2016 by Aman Gupta and Sameer Mehta, Boat started with a simple mission: to provide high-quality audio products at affordable prices for the Indian market. The company recognized that while premium audio brands existed, they were often out of reach for the average Indian consumer.

**Key Factors Behind Boat's Success:**

**1. Understanding the Indian Consumer**
Boat's founders deeply understood the Indian market's price sensitivity and preference for value. They positioned their products as premium-quality alternatives to expensive international brands.

**2. Strategic Product Positioning**
The company focused on the sweet spot between quality and affordability, offering products that were significantly better than budget options but much more accessible than luxury brands.

**3. Digital-First Marketing**
Boat leveraged social media and influencer marketing effectively, building a strong brand presence among young, tech-savvy consumers who were active on platforms like Instagram and YouTube.

**4. Product Innovation**
Beyond just audio, Boat expanded into smartwatches, fitness bands, and other lifestyle tech products, creating a comprehensive ecosystem that appealed to the modern Indian consumer.

**5. Strong Distribution Network**
The company built robust online and offline distribution channels, ensuring their products were easily accessible across India.

**Market Impact:**
Boat's success has had a profound impact on the Indian consumer electronics market. The company has demonstrated that Indian brands can successfully compete with international players by understanding local consumer needs and preferences.

**Future Prospects:**
With the growing adoption of smart devices and increasing consumer spending on lifestyle products, Boat is well-positioned to continue its growth trajectory. The company's focus on innovation and understanding of the Indian market gives it a competitive advantage in the rapidly evolving consumer electronics space.

Boat's story serves as an inspiration for other Indian entrepreneurs looking to build successful consumer brands in competitive markets.`,
      sourceUrl: "", // Removed problematic URL
      sourceSite: "Boat Lifestyle",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "audio, technology, innovation",
      products: {
        connect: [{ slug: "boat-smartwatch" }]
      }
    },
    {
      title: "Sugar Cosmetics: The Rise of Indian Beauty Brands",
      slug: "sugar-cosmetics-indian-beauty-rise",
      excerpt: "How Sugar Cosmetics is leading the charge in the Indian beauty industry",
      contentMD: "The Indian beauty market is experiencing unprecedented growth...",
      sourceUrl: "",
      sourceSite: "Sugar Cosmetics",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "beauty, indian-brands, cosmetics",
      products: {
        connect: [{ slug: "sugar-cosmetics-lipstick" }]
      }
    },
    {
      title: "Lenskart: Digital Eye Care Revolution",
      slug: "lenskart-digital-eye-care",
      excerpt: "Lenskart's digital-first approach to eye care and vision correction",
      contentMD: "In the digital age, eye care has become more important than ever...",
      sourceUrl: "",
      sourceSite: "Lenskart",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "eyewear, digital, healthcare",
      products: {
        connect: [{ slug: "lenskart-eyeglasses" }]
      }
    },
    {
      title: "Wakefit: The Science of Better Sleep",
      slug: "wakefit-science-better-sleep",
      excerpt: "Understanding the technology behind Wakefit's sleep solutions",
      contentMD: "Sleep is one of the most important aspects of our health...",
      sourceUrl: "",
      sourceSite: "Wakefit",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "sleep, health, technology",
      products: {
        connect: [{ slug: "wakefit-mattress" }]
      }
    },
    {
      title: "CaratLane: Sustainable Luxury Jewelry",
      slug: "caratlane-sustainable-luxury",
      excerpt: "How CaratLane is making luxury jewelry sustainable and accessible",
      contentMD: "The jewelry industry is evolving towards sustainability...",
      sourceUrl: "",
      sourceSite: "CaratLane",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "jewelry, luxury, sustainability",
      products: {
        connect: [{ slug: "caratlane-jewelry" }]
      }
    },
    {
      title: "Nykaa: E-commerce Beauty Empire",
      slug: "nykaa-ecommerce-beauty-empire",
      excerpt: "The story of Nykaa's rise to become India's leading beauty e-commerce platform",
      contentMD: `Nykaa has transformed the way Indians discover and purchase beauty products. Founded in 2012 by Falguni Nayar, the company has revolutionized the beauty retail landscape in India by creating a comprehensive platform that combines e-commerce, content, and community.

The company's success story began with a simple yet powerful insight: Indian consumers were underserved in the beauty and personal care space. Traditional retail stores had limited selections, and international brands were often inaccessible or too expensive for the average Indian consumer.

Nykaa's innovative approach included:

**1. Curated Product Selection**
Nykaa carefully curates its product portfolio, featuring both international luxury brands and emerging Indian beauty companies. This gives consumers access to a wide range of products at various price points.

**2. Content-Driven Commerce**
The platform invests heavily in beauty content, including tutorials, reviews, and trend reports. This content not only educates consumers but also drives engagement and builds trust.

**3. Omnichannel Strategy**
While starting as an online platform, Nykaa has successfully expanded into physical retail with Nykaa Luxe stores and Nykaa On Trend outlets, creating a seamless shopping experience.

**4. Private Label Success**
Nykaa has launched several successful private label brands, including Nykaa Cosmetics, Nykaa Naturals, and Nykaa Pro, which contribute significantly to revenue and margins.

**5. Technology and Personalization**
The platform uses advanced algorithms to provide personalized recommendations, making it easier for consumers to discover products that match their preferences and skin types.

Today, Nykaa stands as India's leading beauty e-commerce platform, with millions of active users and a strong presence across multiple beauty categories. The company's IPO in 2021 was a landmark moment for Indian e-commerce, valuing the company at over $13 billion.

The success of Nykaa has inspired a new generation of Indian beauty entrepreneurs and demonstrated that Indian consumers are ready to embrace premium beauty products when presented with the right combination of selection, service, and experience.`,
      sourceUrl: "",
      sourceSite: "Nykaa",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "ecommerce, beauty, retail",
      products: {
        connect: [{ slug: "nykaa-beauty-products" }]
      }
    },
    {
      title: "Boat: Lifestyle Technology Brand",
      slug: "boat-lifestyle-technology",
      excerpt: "How Boat became India's leading lifestyle technology brand",
      contentMD: "Boat has successfully positioned itself as a lifestyle technology brand...",
      sourceUrl: "",
      sourceSite: "Boat Lifestyle",
      sourceType: "rss",
      status: "PUBLISHED",
      tags: "technology, lifestyle, audio",
      products: {
        connect: [{ slug: "boat-smartwatch" }]
      }
    }
  ]

  for (const postData of posts) {
    const { products, ...postDataWithoutProducts } = postData
    const post = await prisma.post.create({
      data: {
        ...postDataWithoutProducts,
        publishedAt: postData.status === "PUBLISHED" ? new Date() : null,
        products: products
      }
    })
    console.log(`Created post: ${post.title}`)
  }

  // Create admin user
  const adminUser = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@sharktankhub.com",
      role: "ADMIN"
    }
  })
  console.log(`Created admin user: ${adminUser.email}`)

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
