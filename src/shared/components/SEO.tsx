import { Helmet } from 'react-helmet-async'
import type { ReactNode } from 'react'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article' | 'profile'
  author?: string
  publishedTime?: string
  modifiedTime?: string
  structuredData?: Record<string, unknown>
  children?: ReactNode
}

const defaultSEO = {
  title: 'TaxAxios - Modern Tax Management Platform',
  description:
    'Streamline your tax operations with our comprehensive platform designed for businesses, banks, and financial institutions. Secure, fast, and reliable tax management.',
  keywords: [
    'tax management',
    'payroll automation',
    'tax compliance',
    'tax software',
    'payroll software',
    'tax platform',
    'financial management',
    'tax automation',
  ],
  image: '/og-image.png',
  url: 'https://taxaxios.com',
  type: 'website' as const,
}

export function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type,
  author,
  publishedTime,
  modifiedTime,
  structuredData,
  children,
}: SEOProps) {
  const seo = {
    title: title ? `${title} | TaxAxios` : defaultSEO.title,
    description: description || defaultSEO.description,
    keywords: keywords || defaultSEO.keywords,
    image: image || defaultSEO.image,
    url: url || defaultSEO.url,
    type: type || defaultSEO.type,
    author: author || 'TaxAxios',
  }

  const structuredDataObj = structuredData || {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'TaxAxios',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '150',
    },
  }

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{seo.title}</title>
      <meta name="title" content={seo.title} />
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords.join(', ')} />
      <meta name="author" content={seo.author} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={seo.type} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:site_name" content="TaxAxios" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={seo.url} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
      <meta name="twitter:creator" content="@taxaxios" />

      {/* Article specific */}
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {author && <meta property="article:author" content={author} />}

      {/* Structured Data */}
      <script type="application/ld+json">{JSON.stringify(structuredDataObj)}</script>

      {/* Canonical URL */}
      <link rel="canonical" href={seo.url} />

      {children}
    </Helmet>
  )
}

