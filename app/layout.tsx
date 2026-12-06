import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'High Arch 5 - SEO Smoke Test',
  description: 'High Arch 5 SEO smoke test application',
  openGraph: {
    title: 'High Arch 5 - SEO Smoke Test',
    description: 'High Arch 5 SEO smoke test application',
    url: `${process.env.NEXT_PUBLIC_SITE_URL}`,
    siteName: 'High Arch 5',
    type: 'website',
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'High Arch 5 - SEO Smoke Test',
    description: 'High Arch 5 SEO smoke test application',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'High Arch 5', url: process.env.NEXT_PUBLIC_SITE_URL }) }}
        />
        {children}
      </body>
    </html>
  )
}
