import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  url?: string;
  image?: string;
  schema?: Record<string, any> | Record<string, any>[];
}

export function SEO({
  title,
  description,
  keywords = "IT Institute in Muridke, Computer Courses Muridke, Virtual University Campus Muridke, Best Training Institute Muridke",
  url = "https://winwareinstitute.com",
  image = "https://winwareinstitute.com/assets/hero-1.webp",
  schema,
}: SEOProps) {
  // Advanced LocalBusiness and EducationalOrganization schema graphs for Google Search Snippets
  const localBusinessSchema = {
    "@type": "LocalBusiness",
    "@id": "https://winwareinstitute.com/#localbusiness",
    "name": "Winware Institute of Computer Science Muridke",
    "image": image,
    "url": url,
    "telephone": "0092-344-4141-143",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Behind Mujahid Hotel, G.T Road",
      "addressLocality": "Muridke",
      "addressRegion": "Punjab",
      "postalCode": "39000",
      "addressCountry": "PK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "31.8028",
      "longitude": "74.2561"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "20:00"
    }
  };

  const eduOrganizationSchema = {
    "@type": "EducationalOrganization",
    "@id": "https://winwareinstitute.com/#organization",
    "name": "Winware Institute of Computer Science",
    "url": "https://winwareinstitute.com",
    "logo": "https://winwareinstitute.com/assets/logo.webp",
    "description": "Pakistan's No.1 IT Training Institute in Muridke - offering Freelancing, Coding, Graphic Designing, and Spoken English.",
    "sameAs": [
      "https://www.facebook.com/winwaregroupofcollegesmuridkecampus",
      "https://www.instagram.com/winware_institute",
      "https://linkedin.com/company/Winware",
      "https://youtube.com/Winware"
    ]
  };

  // Build the complete combined Schema Graph
  const graph: any[] = [localBusinessSchema, eduOrganizationSchema];
  if (schema) {
    if (Array.isArray(schema)) {
      graph.push(...schema);
    } else {
      graph.push(schema);
    }
  }

  const completeSchema = {
    "@context": "https://schema.org",
    "@graph": graph
  };

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Winware Institute of Computer Science" />
      <meta property="og:locale" content="en_PK" />
      <meta property="og:site_name" content="Winware Institute" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Canonical Link */}
      <link rel="canonical" href={url} />

      {/* Combined Schema Graph Injection */}
      <script type="application/ld+json">
        {JSON.stringify(completeSchema)}
      </script>
    </Helmet>
  );
}
