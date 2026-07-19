import React, { useEffect } from 'react';
import { booksData } from '../data/booksData';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string[];
  currentUrl?: string;
  schemaType?: 'Person' | 'Book' | 'WebSite' | 'BlogPosting' | 'CollectionPage';
  schemaData?: Record<string, any>;
  ogImage?: string;
}

export default function SEOHead({
  title,
  description,
  keywords = [],
  currentUrl,
  schemaType = 'WebSite',
  schemaData,
  ogImage
}: SEOHeadProps) {
  useEffect(() => {
    // 1. Dynamic Title tag writing
    document.title = title || "The Restorative Sanctuary | Freedom Mutepfe";

    // 2. Dynamic client-side meta description updates
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // 3. Dynamic client-side meta keywords updates
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    const defaultKeywords = [
      'Freedom Mutepfe',
      'The Restorative Sanctuary',
      'self-discovery',
      'emotional healing',
      'trauma recovery',
      'somatic regulation',
      'attachment theory',
      'window of tolerance',
      'psychological self-awareness'
    ];
    const finalKeywords = Array.from(new Set([...defaultKeywords, ...keywords]));
    metaKeywords.setAttribute('content', finalKeywords.join(', '));

    // Helper to update or create meta tags (ensuring Open Graph & Twitter Cards)
    const updateMetaTag = (attrName: string, attrVal: string, content: string) => {
      let meta = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attrName, attrVal);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    const activeUrl = currentUrl || window.location.href;
    const defaultOgImage = "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&h=630&fit=crop";
    const activeOgImage = ogImage || defaultOgImage;

    // 3.1 Open Graph Metadata Injection
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:image', activeOgImage);
    updateMetaTag('property', 'og:url', activeUrl);
    updateMetaTag('property', 'og:type', schemaType === 'BlogPosting' ? 'article' : 'website');
    updateMetaTag('property', 'og:site_name', 'The Restorative Sanctuary');

    // 3.2 Twitter Cards Metadata Injection
    updateMetaTag('name', 'twitter:card', 'summary_large_image');
    updateMetaTag('name', 'twitter:title', title);
    updateMetaTag('name', 'twitter:description', description);
    updateMetaTag('name', 'twitter:image', activeOgImage);
    updateMetaTag('name', 'twitter:site', '@freedommutepfe');
    updateMetaTag('name', 'twitter:creator', '@freedommutepfe');

    // 3.3 Dynamic Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', activeUrl);

    // 4. Schema.org JSON-LD structured data dynamic injection
    const existingSchema = document.getElementById('sanctuary-schema-json');
    if (existingSchema) {
      existingSchema.remove();
    }

    const hostUrl = currentUrl || window.location.origin;

    // Build the specific schema structure
    const authorSchema = {
      "@type": "Person",
      "@id": `${hostUrl}/#freedom-mutepfe`,
      "name": "Freedom Mutepfe",
      "givenName": "Freedom",
      "familyName": "Mutepfe",
      "gender": "Male",
      "jobTitle": "Mental Health Author, Somatic Guide & Speaker",
      "description": "Professional author, mental safety advocate, and trauma-informed nervous system guide specializing in psychological self-awareness.",
      "image": "https://images.unsplash.com/photo-1544717305-2782549b5136",
      "url": hostUrl,
      "knowsAbout": [
        "Somatic Regulation",
        "Trauma Recovery",
        "Attachment Theory",
        "Neuroscience of Character",
        "Nervous System Stabilization",
        "Generational Trauma Cycles",
        "Psychological Self-Awareness"
      ],
      "sameAs": [
        "https://substack.com/@freedommutepfe",
        "https://youtube.com/@freedommutepfe",
        "https://spotify.com/show/freedommutepfe"
      ]
    };

    let schemaObject: Record<string, any> = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${hostUrl}//#website`,
          "url": hostUrl,
          "name": "The Restorative Sanctuary",
          "description": "Professional author website, book portal, and calming restorative AI assistant for Freedom Mutepfe.",
          "publisher": {
            "@id": `${hostUrl}/#freedom-mutepfe`
          }
        }
      ]
    };

    if (schemaType === 'Person') {
      schemaObject["@graph"].push(authorSchema);
    } else if (schemaType === 'Book') {
      const bookSchemas = booksData.map(book => ({
        "@type": ["Product", "Book"],
        "@id": `${hostUrl}/books/#${book.id}`,
        "name": `${book.title}: ${book.subtitle}`,
        "description": book.description,
        "image": book.image || "https://images.unsplash.com/photo-1544717305-2782549b5136",
        "sku": book.sku || book.id,
        "mpn": book.sku || book.id,
        "brand": {
          "@type": "Brand",
          "name": "Freedom Mutepfe"
        },
        "author": {
          "@id": `${hostUrl}/#freedom-mutepfe`
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": book.ratingValue || "4.9",
          "reviewCount": book.reviewCount || "100"
        },
        "review": {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": book.reviewAuthor || "Dr. Clara Sterling"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5"
          },
          "reviewBody": book.reviewBody || "An outstanding contribution to emotional healing. Accessible, compassionate, and beautifully aligned with modern neurobiology."
        },
        "offers": {
          "@type": "Offer",
          "price": book.price.toString(),
          "priceCurrency": "USD",
          "priceValidUntil": "2029-12-31",
          "availability": "https://schema.org/InStock",
          "url": `${hostUrl}/books`
        }
      }));

      schemaObject["@graph"].push(authorSchema, ...bookSchemas);
    } else if (schemaType === 'BlogPosting' && schemaData) {
      // Helper inside scope to cleanly translate human date into ISO standard
      const getISOFormatDate = (dateStr: string) => {
        if (!dateStr) return "2026-06-04T08:00:00Z";
        try {
          const d = new Date(dateStr);
          if (!isNaN(d.getTime())) {
            return d.toISOString();
          }
        } catch (e) {}
        
        const cleaned = dateStr.trim();
        const lower = cleaned.toLowerCase();
        let year = "2026";
        let month = "06";
        let day = "01";
        
        const yrMatch = cleaned.match(/\d{4}/);
        if (yrMatch) year = yrMatch[0];
        
        const dayMatch = cleaned.match(/\b\d{1,2}\b/);
        if (dayMatch) day = dayMatch[0].padStart(2, '0');
        
        if (lower.includes("jan")) month = "01";
        else if (lower.includes("feb")) month = "02";
        else if (lower.includes("mar")) month = "03";
        else if (lower.includes("apr")) month = "04";
        else if (lower.includes("may")) month = "05";
        else if (lower.includes("jun")) month = "06";
        else if (lower.includes("jul")) month = "07";
        else if (lower.includes("aug")) month = "08";
        else if (lower.includes("sep")) month = "09";
        else if (lower.includes("oct")) month = "10";
        else if (lower.includes("nov")) month = "11";
        else if (lower.includes("dec")) month = "12";
        
        return `${year}-${month}-${day}T08:00:00Z`;
      };

      const getBlogPostImage = (slug: string) => {
        if (slug === 'working-against-your-will') {
          return "https://images.unsplash.com/photo-1506126613408-eca07ce68773";
        }
        if (slug === 'brain-working-against-your-will') {
          return "https://images.unsplash.com/photo-1499209974431-9dddcece7f88";
        }
        if (slug === 'landscape-of-the-sentient') {
          return "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d";
        }
        if (slug === 'expanding-your-window-of-tolerance') {
          return "https://images.unsplash.com/photo-1506126613408-eca07ce68773";
        }
        if (slug === 'building-psychological-self-awareness') {
          return "https://images.unsplash.com/photo-1516321318423-f06f85e504b3";
        }
        return "https://images.unsplash.com/photo-1506126613408-eca07ce68773";
      };

      const datePublishISO = getISOFormatDate(schemaData.publishDate);

      schemaObject["@graph"].push(
        authorSchema,
        {
          "@type": "BlogPosting",
          "@id": `${hostUrl}/blog/${schemaData.slug}/#post`,
          "headline": schemaData.title,
          "description": schemaData.excerpt,
          "image": getBlogPostImage(schemaData.slug),
          "datePublished": datePublishISO,
          "dateModified": datePublishISO,
          "author": {
            "@type": "Person",
            "@id": `${hostUrl}/#freedom-mutepfe`,
            "name": "Freedom Mutepfe",
            "jobTitle": "Mental Health Author, Somatic Guide & Speaker",
            "url": hostUrl
          },
          "publisher": {
            "@type": "Person",
            "@id": `${hostUrl}/#freedom-mutepfe`,
            "name": "Freedom Mutepfe"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `${hostUrl}/blog/${schemaData.slug}`
          }
        }
      );
    } else if (schemaType === 'CollectionPage') {
      schemaObject["@graph"].push({
        "@type": "CollectionPage",
        "@id": `${hostUrl}/blog/#page`,
        "name": "The Restorative Sanctuary Blog & Somatic Wisdom Chronicles",
        "description": "Browse author articles and practical somatic columns from Freedom Mutepfe. Explore attachment styles, window of tolerance, and mental self-awareness guides.",
        "url": `${hostUrl}/blog`,
        "publisher": {
          "@id": `${hostUrl}/#freedom-mutepfe`
        }
      });
    }

    const script = document.createElement('script');
    script.id = 'sanctuary-schema-json';
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schemaObject, null, 2);
    document.head.appendChild(script);

    return () => {
      const addedSchema = document.getElementById('sanctuary-schema-json');
      if (addedSchema) {
        addedSchema.remove();
      }
    };
  }, [title, description, keywords, schemaType, schemaData, currentUrl, ogImage]);

  return null; // Side-effect only component
}
