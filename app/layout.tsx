import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const SITE_URL = "https://halloweenexpressinlandempire.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Halloween Express Inland Empire | Montclair, CA Costume & Halloween Superstore",
  description:
    "Halloween Express Inland Empire in Montclair, CA is open year-round with 1000+ costumes, decorations, animated props, masks & wigs. 8945 Central Ave, Montclair, CA 91763. Rated 4.5★ on Google.",
  keywords: [
    "Halloween Express Inland Empire",
    "Halloween store Montclair CA",
    "Halloween costumes Inland Empire",
    "Halloween decorations Montclair",
    "costume store near me",
  ],
  openGraph: {
    title: "Halloween Express Inland Empire",
    description:
      "Montclair, CA's year-round Halloween superstore. Costumes, decor, animated props, masks & wigs. Open now at 8945 Central Ave.",
    url: SITE_URL,
    siteName: "Halloween Express Inland Empire",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Halloween Express Inland Empire",
    description: "Montclair, CA's year-round Halloween superstore. Open now at 8945 Central Ave.",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%8E%83%3C/text%3E%3C/svg%3E",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Halloween Express Inland Empire",
  image: "https://halloweenexpressinlandempire.com/opengraph-image",
  "@id": SITE_URL,
  url: SITE_URL,
  telephone: "+1-909-609-5954",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "8945 Central Ave",
    addressLocality: "Montclair",
    addressRegion: "CA",
    postalCode: "91763",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "12:00",
      closes: "20:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/halloweenexpressinlandempire/",
    "https://www.yelp.com/biz/halloween-express-inland-empire-montclair",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    reviewCount: "102",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Creepster&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body bg-ink">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
