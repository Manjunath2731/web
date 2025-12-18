import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
}

const defaultSEO = {
  title: 'Poorvadi - Innovative Software Solutions & AI Technology',
  description:
    'Transform your business with cutting-edge software development, AI-powered solutions, and custom applications. Poorvadi delivers world-class technology services.',
  keywords:
    'software development, AI solutions, machine learning, web development, mobile apps, LMS, learning management system, custom software, technology consulting',
  ogImage: '/og-image.jpg',
};

export const SEO = ({ title, description, keywords, ogImage }: SEOProps) => {
  const location = useLocation();
  const siteUrl = 'https://poorvadi.com';

  const seoTitle = title ? `${title} | Poorvadi` : defaultSEO.title;
  const seoDescription = description || defaultSEO.description;
  const seoKeywords = keywords || defaultSEO.keywords;
  const seoImage = ogImage || defaultSEO.ogImage;
  const canonicalUrl = `${siteUrl}${location.pathname}`;

  useEffect(() => {
    document.title = seoTitle;

    // Update meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    updateMetaTag('description', seoDescription);
    updateMetaTag('keywords', seoKeywords);

    // Open Graph tags
    updateMetaTag('og:title', seoTitle, true);
    updateMetaTag('og:description', seoDescription, true);
    updateMetaTag('og:image', seoImage, true);
    updateMetaTag('og:url', canonicalUrl, true);
    updateMetaTag('og:type', 'website', true);

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', seoTitle);
    updateMetaTag('twitter:description', seoDescription);
    updateMetaTag('twitter:image', seoImage);

    // Canonical URL
    let linkElement = document.querySelector('link[rel="canonical"]');
    if (!linkElement) {
      linkElement = document.createElement('link');
      linkElement.setAttribute('rel', 'canonical');
      document.head.appendChild(linkElement);
    }
    linkElement.setAttribute('href', canonicalUrl);
  }, [seoTitle, seoDescription, seoKeywords, seoImage, canonicalUrl]);

  return null;
};
