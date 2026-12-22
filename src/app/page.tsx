import { StudioApp } from "@/components/StudioApp";
import {
  STUDIO_CONFIG,
  isInstagramConfigured,
  isSiteUrlConfigured,
  isWhatsAppConfigured,
} from "@/config/studio";
import { FAQ_ITEMS } from "@/data/studioData";

export default function HomePage() {
  const hasDomain = isSiteUrlConfigured();
  const baseUrl = hasDomain ? STUDIO_CONFIG.siteUrl : undefined;

  const sameAs: string[] = [];
  if (isInstagramConfigured()) sameAs.push(STUDIO_CONFIG.instagramUrl);
  if (isWhatsAppConfigured() && STUDIO_CONFIG.whatsappDirectUrl) {
    sameAs.push(STUDIO_CONFIG.whatsappDirectUrl);
  }

  const orgId = baseUrl ? `${baseUrl}/#organization` : "#organization";
  const websiteId = baseUrl ? `${baseUrl}/#website` : "#website";
  const serviceId = baseUrl ? `${baseUrl}/#services` : "#services";

  const logoUrl = baseUrl ? `${baseUrl}/images/avora-logo.webp` : undefined;
  const ogImageUrl = baseUrl
    ? `${baseUrl}/images/avora-og-preview.jpg`
    : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: STUDIO_CONFIG.fullTitle,
        alternateName: STUDIO_CONFIG.alternateName,
        slogan: "Ideas Into Impact.",
        description:
          "AVORA Creative Digital Studio transforms ideas into impact with premium website development, promotional and AI videos, social media creatives, posters, banners, and YouTube thumbnails.",
        ...(baseUrl ? { url: `${baseUrl}/` } : {}),
        ...(logoUrl
          ? {
              logo: {
                "@type": "ImageObject",
                url: logoUrl,
                width: 1254,
                height: 1254,
              },
            }
          : {}),
        ...(ogImageUrl ? { image: ogImageUrl } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-8247504435",
          contactType: "customer service",
          url: STUDIO_CONFIG.whatsappDirectUrl,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: STUDIO_CONFIG.fullTitle,
        alternateName: STUDIO_CONFIG.alternateName,
        description:
          "AVORA Creative Digital Studio transforms ideas into impact with premium website development, promotional and AI videos, social media creatives, posters, banners, and YouTube thumbnails.",
        ...(baseUrl ? { url: `${baseUrl}/` } : {}),
        publisher: { "@id": orgId },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Digital Creative & Website Development Services",
        provider: { "@id": orgId },
        serviceType: [
          "Premium Website Development",
          "Business Website Development",
          "Promotional Video Creation",
          "AI Video Production",
          "Poster and Banner Design",
          "Social Media Creative Design",
          "YouTube Thumbnail Design",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StudioApp />
    </>
  );
}
