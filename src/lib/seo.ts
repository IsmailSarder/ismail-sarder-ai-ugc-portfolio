import type { SupabaseProject } from './supabase.ts';
import { PRICING_CATEGORIES } from '../components/Pricing.tsx';
import {
  CASE_STUDIES,
  findCanonicalCaseStudy,
  getCaseStudyByPath,
  mergeCaseStudyWithLiveProject,
  slugifyProjectTitle,
} from '../data/caseStudiesData.ts';
import {
  BLOG_POSTS,
  getBlogPostByPath,
  getBlogPostPath,
} from '../data/blogPosts.ts';

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ||
  'https://ismail-sarder-ai-ugc-ad-creator-creative-studio.ai.studio'
).replace(/\/+$/, '');

export const SAME_AS: string[] = [
  'https://www.linkedin.com/in/ismail-sarder',
  // TODO: Add your verified profile URLs below (uncomment once created):
  // '<Fiverr profile URL>',
  // '<Upwork profile URL>',
  // '<Gumroad profile URL>',
  // '<Behance profile URL>',
];

export interface RouteSeoConfig {
  path: string;
  label: string;
  title: string;
  description: string;
  robots?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: string;
  breadcrumbs: { name: string; path: string }[];
  serviceSchema?: {
    name: string;
    serviceType: string;
    description: string;
  };
}

export interface VideoSchemaSource {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnailUrl: string;
  contentUrl: string;
  durationIso: string;
  aspectRatio: string;
  uploadDate: string;
  routeMatch: string[];
}

export interface IntroVideoSchemaInput {
  heading?: string;
  subheading?: string;
  description?: string;
  video_url?: string;
  thumbnail_url?: string;
  is_published?: boolean;
  updated_at?: string;
}

export interface SchemaFaqItem {
  question: string;
  answer: string;
}

export interface BuildSeoOptions {
  faqs?: SchemaFaqItem[];
  projects?: SupabaseProject[];
  introVideo?: IntroVideoSchemaInput | null;
}

export interface RouteSeoHeadData {
  seo: RouteSeoConfig;
  canonicalUrl: string | null;
  ogUrl: string;
  ogImageUrl: string;
  robots: string;
  jsonLdGraph: Record<string, unknown>[];
}

const RAW_PORTFOLIO_VIDEO_SCHEMA_ITEMS: VideoSchemaSource[] = [
  {
    id: 'video-simple-serum-routine',
    name: 'My Simple Serum Routine: An Honest Skincare Review',
    description:
      'Vertical 9:16 AI UGC skincare review highlighting an effortless daily hydrating serum routine for e-commerce beauty brands.',
    category: 'Beauty & Skincare',
    thumbnailUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245531277_1000030084.png',
    contentUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245521871_1000029752.mp4',
    durationIso: 'PT50S',
    aspectRatio: '9:16',
    uploadDate: '2026-11-01T00:00:00Z',
    routeMatch: ['/', '/portfolio', '/ai-ugc-video-ads', '/beauty-video-ads'],
  },
  {
    id: 'video-lumera-skin-serum',
    name: 'Lumera Skin Serum: Hydrated-Looking Skin, Simple Routine',
    description:
      'Beauty & skincare AI UGC video advertisement demonstrating lightweight hydrating serum texture and direct-response pacing for TikTok and Reels.',
    category: 'Beauty & Skincare',
    thumbnailUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245611859_1000030085.png',
    contentUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245604657_1000029754.mp4',
    durationIso: 'PT30S',
    aspectRatio: '9:16',
    uploadDate: '2026-11-01T00:00:00Z',
    routeMatch: ['/', '/portfolio', '/ai-ugc-video-ads', '/beauty-video-ads'],
  },
  {
    id: 'video-everyday-headphones',
    name: 'Premium Sound, Comfortable All Day: Everyday Headphones Review',
    description:
      'Consumer electronics AI UGC video ad highlighting acoustic clarity and all-day wireless comfort for Meta and TikTok campaigns.',
    category: 'Gadgets & Technology',
    thumbnailUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245714197_1000030086.png',
    contentUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245706375_1000029755.mp4',
    durationIso: 'PT30S',
    aspectRatio: '9:16',
    uploadDate: '2026-11-09T17:35:15Z',
    routeMatch: ['/', '/portfolio', '/ai-ugc-video-ads'],
  },
  {
    id: 'video-pro-ugc-spokesperson',
    name: 'Pro UGC Content That Sells: Real Product Demos That Convert',
    description:
      'Direct-to-camera AI spokesperson creative showcasing structured direct-response hook pacing and visual product demonstration.',
    category: 'AI UGC Ads',
    thumbnailUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245801394_1000030087.png',
    contentUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245792416_1000029756.mp4',
    durationIso: 'PT50S',
    aspectRatio: '9:16',
    uploadDate: '2026-11-09T17:36:43Z',
    routeMatch: ['/', '/portfolio', '/ai-spokesperson-videos', '/ai-ugc-video-ads', '/ai-commercial-videos'],
  },
  {
    id: 'video-oversized-black-tee',
    name: 'Simple Fit. Premium Feel: The Everyday Oversized Black Tee',
    description:
      'Fashion and apparel AI UGC video ad demonstrating relaxed fabric drape, everyday styling, and clean product framing.',
    category: 'Fashion & Lifestyle',
    thumbnailUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245890811_1000030088.png',
    contentUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245883418_1000029757.mp4',
    durationIso: 'PT30S',
    aspectRatio: '9:16',
    uploadDate: '2026-11-09T17:38:12Z',
    routeMatch: ['/', '/portfolio', '/fashion-video-ads', '/ai-ugc-video-ads'],
  },
  {
    id: 'video-noire-perfume-cgi',
    name: 'NOIRÉ – Luxury Perfume CGI Commercial',
    description:
      'Photorealistic 9:16 CGI fragrance commercial crafted with moody studio reflections and luxury pacing for social video campaigns.',
    category: 'CGI Product Ads',
    thumbnailUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794738306514_Perfume_thumbnail_9x16.jpg',
    contentUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794738300263_Perfume.mp4',
    durationIso: 'PT30S',
    aspectRatio: '9:16',
    uploadDate: '2026-11-15T10:23:28Z',
    routeMatch: ['/', '/portfolio', '/cgi-product-ads', '/beauty-video-ads', '/ai-commercial-videos'],
  },
];

export const PORTFOLIO_VIDEO_SCHEMA_ITEMS: VideoSchemaSource[] =
  RAW_PORTFOLIO_VIDEO_SCHEMA_ITEMS.map((item) => {
    const canonical = findCanonicalCaseStudy({
      title: item.name,
      video_url: item.contentUrl,
    });
    if (!canonical) return item;
    return {
      ...item,
      name: canonical.title,
      description: canonical.summary,
      durationIso: parseDurationToIso(canonical.duration),
      thumbnailUrl: canonical.thumbnail_url,
      contentUrl: canonical.video_url,
      aspectRatio: canonical.aspect_ratio,
    };
  });

// Schema.org compliant AggregateOffer entries aligned identically with Pricing.tsx
export const STUDIO_OFFER_CATALOG = {
  '@type': 'OfferCatalog',
  name: 'AI Video Ad Production Packages (Introductory Launch Pricing)',
  itemListElement: [
    {
      '@type': 'AggregateOffer',
      name: 'AI UGC Video Ads (Starter $25 · Growth $55 · Pro $99)',
      description:
        '1 to 4 AI UGC video ads with direct-response scripts, AI voiceover, hook options, captions, and first delivery within 24–48 hours after receiving requirements and assets.',
      priceCurrency: 'USD',
      lowPrice: '25',
      highPrice: '99',
      offerCount: '3',
      url: `${SITE_URL}/ai-ugc-video-ads`,
    },
    {
      '@type': 'AggregateOffer',
      name: 'AI CGI Product Ads (Starter $45 · Growth $95 · Pro $179)',
      description:
        '1 to 4 photorealistic 3D CGI product spots with studio lighting, camera motion, custom SFX, and first delivery within 24–48 hours after receiving requirements and assets.',
      priceCurrency: 'USD',
      lowPrice: '45',
      highPrice: '179',
      offerCount: '3',
      url: `${SITE_URL}/cgi-product-ads`,
    },
    {
      '@type': 'AggregateOffer',
      name: 'AI Commercial Videos (Starter $79 · Growth $149 · Premium $299)',
      description:
        'Multi-scene brand storytelling commercials combining AI talent, B-roll, and CGI polish with first delivery within 24–48 hours after receiving requirements and assets.',
      priceCurrency: 'USD',
      lowPrice: '79',
      highPrice: '299',
      offerCount: '3',
      url: `${SITE_URL}/ai-commercial-videos`,
    },
  ],
};

// Individual Offer items built directly from PRICING_CATEGORIES for /pricing JSON-LD
export const PRICING_OFFER_ITEMS = PRICING_CATEGORIES.flatMap((category) =>
  category.tiers.map((tier) => ({
    '@type': 'Offer',
    '@id': `${SITE_URL}/pricing#${tier.id}`,
    name: tier.fullLabel,
    description: tier.description,
    priceCurrency: 'USD',
    price: String(tier.price),
    url: `${SITE_URL}/pricing#${tier.id}`,
    itemOffered: {
      '@type': 'Service',
      name: `${category.serviceName} — ${tier.name}`,
      serviceType: category.serviceName,
      description: `${tier.videosSummary} (${tier.durationSummary}, ${tier.revisionsSummary})`,
    },
  }))
);

export const ROUTE_SEO_CONFIG: Record<string, RouteSeoConfig> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'AI UGC Video Ads Creator for E-commerce | Ismail Sarder',
    description:
      'Done-for-you AI UGC & CGI product video ads for skincare, fashion and tech brands. Packages from $25. First delivery in 24–48 hours.',
    changefreq: 'weekly',
    priority: '1.0',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/ai-ugc-video-ads': {
    path: '/ai-ugc-video-ads',
    label: 'AI UGC Video Ads',
    title: 'Hire an AI UGC Creator for Your Brand | Ismail Sarder',
    description:
      'Hire an AI UGC creator for done-for-you video ads: script, AI creator, voice and edit for TikTok, Reels and Meta. From $25.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI UGC Video Ads', path: '/ai-ugc-video-ads' },
    ],
    serviceSchema: {
      name: 'Hire an AI UGC Creator — Video Ad Production',
      serviceType: 'AI UGC Video Ads',
      description:
        'Done-for-you video ads built with AI-generated creators: conversion scriptwriting, voiceover, captions, and multi-ratio exports starting at $25.',
    },
  },
  '/ai-ugc-ads-for-shopify': {
    path: '/ai-ugc-ads-for-shopify',
    label: 'AI UGC Ads for Shopify',
    title: 'AI UGC Ads for Shopify Stores | Ismail Sarder',
    description:
      'Done-for-you AI UGC video ads built from your Shopify product URL and photos for TikTok, Reels and Meta. Check current platform AI policies.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI UGC Ads for Shopify', path: '/ai-ugc-ads-for-shopify' },
    ],
    serviceSchema: {
      name: 'AI UGC Video Ads for Shopify Stores',
      serviceType: 'Shopify AI UGC Video Ad Production',
      description:
        'Scripted vertical and feed AI UGC video ads produced from Shopify product URLs and photography starting at $25.',
    },
  },
  '/ai-spokesperson-videos': {
    path: '/ai-spokesperson-videos',
    label: 'AI Spokesperson Videos',
    title: 'AI Spokesperson Video Ads for Brands | Ismail Sarder',
    description:
      'Realistic AI spokesperson video ads with natural voice delivery, tailored scripts, and regional English accents for Shopify, DTC, and SaaS brands.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI Spokesperson Videos', path: '/ai-spokesperson-videos' },
    ],
    serviceSchema: {
      name: 'AI Spokesperson Video Ads',
      serviceType: 'AI Spokesperson Videos',
      description:
        'Photorealistic AI presenters delivering product explainers, brand stories, and direct-response hooks.',
    },
  },
  '/cgi-product-ads': {
    path: '/cgi-product-ads',
    label: 'CGI Product Ads',
    title: 'CGI Perfume & 3D Product Video Ads | Ismail Sarder',
    description:
      'Cinematic CGI product commercials for perfume, sneakers and gadgets: macro shots, liquid and light effects for premium brand ads.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'CGI Product Ads', path: '/cgi-product-ads' },
    ],
    serviceSchema: {
      name: 'CGI Perfume & 3D Product Video Ads',
      serviceType: 'CGI Product Ads',
      description:
        'Cinematic CGI product commercials featuring macro bottle shots, liquid and light effects for fragrance, footwear, and gadget brands starting at $45.',
    },
  },
  '/ai-commercial-videos': {
    path: '/ai-commercial-videos',
    label: 'AI Commercial Videos',
    title: 'AI Commercial Videos & Brand Launch Films | Ismail Sarder',
    description:
      'Multi-scene AI Commercial Videos starting at $79 blending AI spokespersons, lifestyle product scenes, and CGI visuals. First delivery within 24–48 hours.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI Commercial Videos', path: '/ai-commercial-videos' },
    ],
    serviceSchema: {
      name: 'AI Commercial Videos',
      serviceType: 'AI Commercial Video Production',
      description:
        'Multi-scene brand storytelling commercials combining AI presenters, lifestyle B-roll, and 3D CGI polish starting at $79.',
    },
  },
  '/beauty-video-ads': {
    path: '/beauty-video-ads',
    label: 'Beauty Video Ads',
    title: 'AI UGC Ads for Skincare Brands | Ismail Sarder',
    description:
      'Done-for-you AI UGC video ads for skincare brands: hooks, routines and texture reveals for TikTok, Reels and Meta. Packages from $25.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Beauty Video Ads', path: '/beauty-video-ads' },
    ],
    serviceSchema: {
      name: 'AI UGC Ads for Skincare & Beauty Brands',
      serviceType: 'Beauty & Skincare Video Advertising',
      description:
        'Done-for-you AI UGC skincare ads using AI-generated creators to showcase routines, serum textures, and product benefits starting at $25.',
    },
  },
  '/fashion-video-ads': {
    path: '/fashion-video-ads',
    label: 'Fashion Video Ads',
    title: 'AI UGC Ads for Fashion Brands | Ismail Sarder',
    description:
      'Creator-style AI UGC video ads for fashion and apparel brands: styling, lookbook and try-on style hooks for TikTok, Reels and Meta.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Fashion Video Ads', path: '/fashion-video-ads' },
    ],
    serviceSchema: {
      name: 'AI UGC Ads for Fashion & Apparel Brands',
      serviceType: 'Fashion Video Advertising',
      description:
        'Creator-style AI UGC fashion ads showcasing styling hooks, fit checks, lookbooks, and footwear reveals across TikTok, Reels, and Meta.',
    },
  },
  '/portfolio': {
    path: '/portfolio',
    label: 'Portfolio',
    title: 'AI UGC & CGI Video Ads Portfolio | Ismail Sarder',
    description:
      'Watch AI UGC video ads, AI spokesperson concepts, product demonstrations, and CGI product commercials created by Ismail Sarder.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Portfolio', path: '/portfolio' },
    ],
  },
  '/about': {
    path: '/about',
    label: 'About',
    title: 'About Ismail Sarder | AI UGC Video Ads Creator',
    description:
      'Meet Ismail Sarder, AI UGC Video Ads Creator & Creative Strategist partnering with e-commerce brands and marketing agencies globally.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  '/pricing': {
    path: '/pricing',
    label: 'Pricing',
    title: 'AI UGC Ad Pricing & Packages | Ismail Sarder',
    description:
      'Compare transparent AI UGC, 3D CGI & brand commercial packages ($25–$299), deliverables, revisions, and commercial rights.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ],
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Hire Ismail Sarder | AI UGC & Video Ad Project Brief',
    description:
      'Submit your project brief or negotiate a custom AI UGC, CGI Product Ad, or Commercial Video package. Packages start at $25 for first 3–5 clients.',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  '/blog': {
    path: '/blog',
    label: 'Blog',
    title: 'AI UGC & Video Ad Blog | Ismail Sarder',
    description:
      'Practical guides on AI UGC video ads, 3D CGI commercials, creative testing workflows, and platform AI content rules by Ismail Sarder.',
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ],
  },
  ...Object.fromEntries(
    BLOG_POSTS.map((post): [string, RouteSeoConfig] => {
      const postPath = getBlogPostPath(post.slug);
      return [
        postPath,
        {
          path: postPath,
          label: post.title,
          title: post.seoTitle || post.title,
          description: post.description,
          changefreq: 'monthly',
          priority: '0.8',
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: postPath },
          ],
        },
      ];
    })
  ),
  ...Object.fromEntries(
    CASE_STUDIES.map((cs): [string, RouteSeoConfig] => [
      cs.path,
      {
        path: cs.path,
        label: cs.breadcrumbLabel,
        title: cs.seoTitle,
        description: cs.seoDescription,
        changefreq: 'monthly',
        priority: '0.7',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: cs.breadcrumbLabel, path: cs.path },
        ],
      },
    ])
  ),
};

export const NOT_FOUND_SEO: RouteSeoConfig = {
  path: '/404',
  label: 'Page Not Found',
  title: 'Page Not Found (404) | Ismail Sarder AI UGC Studio',
  description:
    'The requested page could not be found. Explore AI UGC Video Ads, CGI Product Commercials, Portfolio, Services, or submit a project inquiry.',
  robots: 'noindex, follow',
  breadcrumbs: [{ name: 'Home', path: '/' }],
};

export const ADMIN_SEO: RouteSeoConfig = {
  path: '/admin',
  label: 'Admin Dashboard',
  title: 'Admin Login | Ismail Sarder Studio',
  description: 'Restricted studio administration portal.',
  robots: 'noindex, nofollow',
  breadcrumbs: [{ name: 'Home', path: '/' }],
};

export const INDEXABLE_PATHS = Object.keys(ROUTE_SEO_CONFIG);

export function normalizePathname(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const withoutHashOrQuery = rawPath.split('#')[0].split('?')[0];
  const cleaned = withoutHashOrQuery.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getRouteSeo(pathname: string): RouteSeoConfig {
  const normalized = normalizePathname(pathname);
  if (normalized === '/admin' || normalized.startsWith('/admin/')) {
    return ADMIN_SEO;
  }
  return ROUTE_SEO_CONFIG[normalized] || NOT_FOUND_SEO;
}

export function isKnownRoute(pathname: string): boolean {
  const normalized = normalizePathname(pathname);
  return Boolean(ROUTE_SEO_CONFIG[normalized]);
}

/**
 * Converts UI duration strings such as "0:28", "1:00", "24s" to valid ISO-8601 duration ("PT28S", "PT1M").
 */
export function parseDurationToIso(rawDuration?: string | null): string {
  const cleaned = (rawDuration || '').trim();
  if (!cleaned) return 'PT30S';

  if (/^PT/i.test(cleaned)) {
    return cleaned.toUpperCase();
  }

  const mmss = cleaned.match(/^(\d+):(\d{1,2})$/);
  if (mmss) {
    const mins = parseInt(mmss[1], 10);
    const secs = parseInt(mmss[2], 10);
    if (mins > 0 && secs > 0) return `PT${mins}M${secs}S`;
    if (mins > 0) return `PT${mins}M`;
    return `PT${Math.max(1, secs)}S`;
  }

  const numOnly = parseInt(cleaned.replace(/\D/g, ''), 10);
  if (!Number.isNaN(numOnly) && numOnly > 0) {
    return `PT${numOnly}S`;
  }

  return 'PT30S';
}

function formatIsoUploadDate(rawDate?: string | null): string {
  if (!rawDate) return '2026-11-18T00:00:00Z';
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return '2026-11-18T00:00:00Z';
  return parsed.toISOString();
}

function inferRouteMatchesForProject(project: SupabaseProject): string[] {
  const routes = new Set<string>(['/portfolio']);
  const haystack = `${project.title} ${project.category} ${project.description}`.toLowerCase();

  if (project.is_featured) routes.add('/');
  if (
    haystack.includes('cgi') ||
    haystack.includes('3d') ||
    haystack.includes('perfume') ||
    haystack.includes('sneaker') ||
    haystack.includes('bloom') ||
    haystack.includes('beat')
  ) {
    routes.add('/cgi-product-ads');
  }
  if (
    haystack.includes('ugc') ||
    haystack.includes('serum') ||
    haystack.includes('headphone') ||
    haystack.includes('tee') ||
    haystack.includes('spokesperson')
  ) {
    routes.add('/ai-ugc-video-ads');
  }
  if (haystack.includes('spokesperson') || haystack.includes('demo') || haystack.includes('ugc')) {
    routes.add('/ai-spokesperson-videos');
  }
  if (
    haystack.includes('serum') ||
    haystack.includes('skin') ||
    haystack.includes('perfume') ||
    haystack.includes('bloom') ||
    haystack.includes('lumière') ||
    haystack.includes('lumiere') ||
    haystack.includes('beauty')
  ) {
    routes.add('/beauty-video-ads');
  }
  if (
    haystack.includes('tee') ||
    haystack.includes('fashion') ||
    haystack.includes('sneaker') ||
    haystack.includes('shoe')
  ) {
    routes.add('/fashion-video-ads');
  }
  if (
    project.category === 'AI Video Ads' ||
    project.category === 'CGI Product Ads' ||
    haystack.includes('commercial')
  ) {
    routes.add('/ai-commercial-videos');
  }
  return Array.from(routes);
}

/**
 * Converts live published Supabase portfolio records (+ published intro video)
 * into clean Schema.org VideoObject descriptors.
 */
export function projectsToVideoSchemas(
  projects?: SupabaseProject[],
  introVideo?: IntroVideoSchemaInput | null
): VideoSchemaSource[] {
  const list: VideoSchemaSource[] = [];
  const seenUrls = new Set<string>();

  if (
    introVideo?.is_published !== false &&
    introVideo?.video_url &&
    introVideo.video_url.startsWith('http')
  ) {
    seenUrls.add(introVideo.video_url);
    list.push({
      id: 'video-creator-intro',
      name: introVideo.subheading || 'Meet Ismail Sarder — AI UGC & CGI Creator Introduction',
      description:
        introVideo.description ||
        'Introduction video showcasing how Ismail Sarder crafts AI UGC video ads and CGI product commercials for e-commerce brands.',
      category: 'Creator Introduction',
      thumbnailUrl:
        introVideo.thumbnail_url && introVideo.thumbnail_url.startsWith('http')
          ? introVideo.thumbnail_url
          : `${SITE_URL}/images/og-share-card.jpg`,
      contentUrl: introVideo.video_url,
      durationIso: 'PT45S',
      aspectRatio: '16:9',
      uploadDate: formatIsoUploadDate(introVideo.updated_at || '2026-11-19T03:00:48Z'),
      routeMatch: ['/', '/about'],
    });
  }

  const sourceProjects = projects && projects.length > 0 ? projects : null;
  if (sourceProjects) {
    for (const p of sourceProjects) {
      if (!p.video_url || !p.video_url.startsWith('http') || seenUrls.has(p.video_url)) {
        continue;
      }
      seenUrls.add(p.video_url);
      const canonical = findCanonicalCaseStudy({
        id: p.id,
        title: p.title,
        video_url: p.video_url,
      });
      const rawTitle = (p.title || '').trim();
      const safeTitle =
        rawTitle && !rawTitle.toLowerCase().startsWith('create a ')
          ? rawTitle
          : `${p.category || 'AI Video Ad'} Showcase`;

      list.push({
        id: `video-${p.id}`,
        name: safeTitle,
        description:
          canonical?.summary ||
          (p.description || '').trim() ||
          `${p.category} production created by Ismail Sarder AI UGC Studio.`,
        category: p.category || 'AI UGC Video Ads',
        thumbnailUrl:
          p.thumbnail_url && p.thumbnail_url.startsWith('http')
            ? p.thumbnail_url
            : `${SITE_URL}/images/og-share-card.jpg`,
        contentUrl: p.video_url,
        durationIso: parseDurationToIso((p.duration || '').trim() || canonical?.duration),
        aspectRatio: p.aspect_ratio || canonical?.aspect_ratio || '9:16',
        uploadDate: formatIsoUploadDate(p.created_at || p.updated_at),
        routeMatch: inferRouteMatchesForProject(p),
      });
    }
  } else {
    for (const fallback of PORTFOLIO_VIDEO_SCHEMA_ITEMS) {
      if (!seenUrls.has(fallback.contentUrl)) {
        seenUrls.add(fallback.contentUrl);
        list.push(fallback);
      }
    }
  }

  return list;
}

/**
 * Generates deterministic SEO metadata + validated Schema.org JSON-LD graph for any route.
 * Used identically during build-time static prerendering and client-side SPA updates.
 */
export function buildRouteSeoHeadData(
  pathname: string,
  options: BuildSeoOptions = {}
): RouteSeoHeadData {
  const baseSeo = getRouteSeo(pathname);
  const baseCaseStudy = baseSeo.path.startsWith('/portfolio/')
    ? getCaseStudyByPath(baseSeo.path)
    : undefined;
  const mergedCaseStudy = baseCaseStudy
    ? mergeCaseStudyWithLiveProject(baseCaseStudy, options.projects)
    : undefined;
  const seo: RouteSeoConfig = mergedCaseStudy
    ? {
        ...baseSeo,
        title: mergedCaseStudy.seoTitle || baseSeo.title,
        description: mergedCaseStudy.seoDescription,
      }
    : baseSeo;

  const isNoIndex = Boolean(seo.robots?.includes('noindex'));
  const ogUrl = seo.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${seo.path}`;
  // Never emit a canonical pointing to the homepage on 404 or noindex admin pages
  const canonicalUrl = isNoIndex ? null : ogUrl;
  const ogImageUrl = `${SITE_URL}/images/og-share-card.jpg`;
  const robots =
    seo.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const personId = `${SITE_URL}/#ismail-sarder`;
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  // Keep minimal clean WebSite schema on noindex/404 pages without duplicate/irrelevant schemas
  if (isNoIndex) {
    return {
      seo,
      canonicalUrl,
      ogUrl,
      ogImageUrl,
      robots,
      jsonLdGraph: [
        {
          '@type': 'WebSite',
          '@id': websiteId,
          url: `${SITE_URL}/`,
          name: 'Ismail Sarder — AI UGC Video Ads Creator & Creative Studio',
          inLanguage: 'en',
        },
      ],
    };
  }

  const areaServedCountries = [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'Canada' },
    { '@type': 'Country', name: 'Australia' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    'Europe',
  ];

  const allVideos = projectsToVideoSchemas(options.projects, options.introVideo);
  const introVideos = allVideos.filter((v) => v.id === 'video-creator-intro');
  const projectVideos = allVideos.filter((v) => v.id !== 'video-creator-intro');

  let matchingVideos: VideoSchemaSource[] = [];
  if (seo.path === '/portfolio') {
    matchingVideos = allVideos;
  } else if (seo.path.startsWith('/portfolio/')) {
    const matchedLiveVideo = mergedCaseStudy
      ? projectVideos.find(
          (v) =>
            v.contentUrl === mergedCaseStudy.video_url ||
            slugifyProjectTitle(v.name) === mergedCaseStudy.slug
        )
      : undefined;
    if (matchedLiveVideo && mergedCaseStudy) {
      matchingVideos = [
        {
          ...matchedLiveVideo,
          name: mergedCaseStudy.title,
          description: mergedCaseStudy.summary,
          durationIso: parseDurationToIso(mergedCaseStudy.duration),
        },
      ];
    } else if (matchedLiveVideo) {
      matchingVideos = [matchedLiveVideo];
    } else if (mergedCaseStudy) {
      matchingVideos = [
        {
          id: `video-${mergedCaseStudy.id}`,
          name: mergedCaseStudy.title,
          description: mergedCaseStudy.summary,
          category: mergedCaseStudy.category,
          thumbnailUrl: mergedCaseStudy.thumbnail_url,
          contentUrl: mergedCaseStudy.video_url,
          durationIso: parseDurationToIso(mergedCaseStudy.duration),
          aspectRatio: mergedCaseStudy.aspect_ratio,
          uploadDate: formatIsoUploadDate(mergedCaseStudy.created_at),
          routeMatch: [mergedCaseStudy.path],
        },
      ];
    }
  } else if (seo.path === '/') {
    const featuredProjectVideos = projectVideos.filter((v) => v.routeMatch.includes('/'));
    const showcaseVideos =
      featuredProjectVideos.length > 0 ? featuredProjectVideos : projectVideos.slice(0, 5);
    matchingVideos = [...introVideos, ...showcaseVideos].slice(0, 6);
  } else if (seo.path === '/about') {
    matchingVideos = introVideos;
  } else if (seo.path === '/contact' || seo.path === '/blog' || seo.path.startsWith('/blog/')) {
    matchingVideos = [];
  } else {
    matchingVideos = projectVideos.filter((v) => v.routeMatch.includes(seo.path)).slice(0, 6);
  }

  const videoNodes: Record<string, unknown>[] = matchingVideos.map((vid) => ({
    '@type': 'VideoObject',
    '@id': `${SITE_URL}/#${vid.id}`,
    name: vid.name,
    description: vid.description,
    thumbnailUrl: vid.thumbnailUrl,
    contentUrl: vid.contentUrl,
    uploadDate: vid.uploadDate,
    duration: vid.durationIso,
    encodingFormat: 'video/mp4',
    isFamilyFriendly: true,
    inLanguage: 'en',
    creator: { '@id': personId },
    genre: vid.category,
  }));

  const breadcrumbId = `${canonicalUrl}#breadcrumb`;
  const webPageId = `${canonicalUrl}#webpage`;
  const buildDateIso = new Date().toISOString().slice(0, 10);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${SITE_URL}/`,
      name: 'Ismail Sarder — AI UGC Video Ads Creator & Creative Studio',
      inLanguage: 'en',
      publisher: { '@id': orgId },
      description:
        'AI UGC Video Ads, CGI Product Ads, and AI Spokesperson Videos studio serving e-commerce, beauty, fashion, tech, and SaaS brands across the USA, UK, Canada, Australia, UAE, and Europe.',
    },
    {
      '@type': 'Organization',
      '@id': orgId,
      name: 'Ismail Sarder AI UGC Creative Studio',
      url: `${SITE_URL}/`,
      // TODO: Upload square 512x512 studio logo to public/images/logo-512.png
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo-512.png`,
      },
      founder: { '@id': personId },
      email: 'mailto:hossenmeismail@gmail.com',
      telephone: '+8801648861141',
      sameAs: SAME_AS,
      areaServed: areaServedCountries,
      description:
        'Creative video production studio producing AI UGC Video Ads, CGI Product Ads, and AI Spokesperson Videos with first delivery within 24–48 hours after receiving project requirements and assets.',
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: 'Ismail Sarder',
      alternateName: 'Ismail Sarder AI UGC Studio',
      jobTitle: 'AI UGC Video Ads Creator & Creative Strategist',
      worksFor: { '@id': orgId },
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/images/about_ismail_creative_director.webp`,
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'BD',
      },
      email: 'mailto:hossenmeismail@gmail.com',
      telephone: '+8801648861141',
      sameAs: SAME_AS,
      knowsAbout: [
        'AI UGC Video Ads',
        'CGI Product Ads',
        'AI Spokesperson Videos',
        'AI Commercial Videos',
        'CGI Product Commercials',
        'E-Commerce Video Creative Production',
      ],
      description:
        'Independent AI UGC Video Ads Creator & Creative Strategist producing AI UGC video ads, 3D CGI product commercials, and AI spokesperson videos for DTC brands in the USA, UK, Canada, Australia, and worldwide.',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: seo.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${crumb.path}`,
      })),
    },
  ];

  // Page-type specific primary node (avoid duplicates across pages)
  if (seo.path === '/about') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/about#profilepage`,
      url: `${SITE_URL}/about`,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/about_ismail_creative_director.webp`,
      },
      mainEntity: { '@id': personId },
      dateModified: buildDateIso,
    });
  } else if (seo.path === '/portfolio') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/portfolio#collection`,
      url: `${SITE_URL}/portfolio`,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
      },
      about: { '@id': personId },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: matchingVideos.length,
        itemListElement: matchingVideos.map((vid, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}/portfolio#${vid.id}`,
          name: vid.name,
        })),
      },
    });
  } else if (seo.path.startsWith('/portfolio/')) {
    const primaryVideoId =
      matchingVideos.length > 0 ? `${SITE_URL}/#${matchingVideos[0].id}` : undefined;
    graph.push({
      '@type': 'WebPage',
      '@id': webPageId,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: matchingVideos[0]?.thumbnailUrl || ogImageUrl,
      },
      about: { '@id': personId },
      ...(primaryVideoId ? { mainEntity: { '@id': primaryVideoId } } : {}),
    });
  } else if (seo.path === '/blog') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/blog#blog`,
      url: `${SITE_URL}/blog`,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': breadcrumbId },
      about: { '@id': personId },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: BLOG_POSTS.length,
        itemListElement: BLOG_POSTS.map((post, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}${getBlogPostPath(post.slug)}`,
          name: post.title,
        })),
      },
    });
  } else if (seo.path.startsWith('/blog/')) {
    const blogPost = getBlogPostByPath(seo.path);
    const articleId = `${canonicalUrl}#article`;
    graph.push({
      '@type': 'WebPage',
      '@id': webPageId,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
      },
      mainEntity: { '@id': articleId },
    });
    if (blogPost) {
      graph.push({
        '@type': 'Article',
        '@id': articleId,
        headline: blogPost.title,
        description: blogPost.description,
        datePublished: blogPost.publishedAt,
        dateModified: blogPost.updatedAt,
        inLanguage: 'en',
        url: canonicalUrl,
        mainEntityOfPage: { '@id': webPageId },
        image: ogImageUrl,
        author: { '@id': personId },
        publisher: { '@id': orgId },
      });
    }
  } else if (seo.path === '/pricing') {
    const pricingCatalogId = `${SITE_URL}/pricing#offercatalog`;
    graph.push({
      '@type': 'WebPage',
      '@id': webPageId,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
      },
      mainEntity: { '@id': pricingCatalogId },
    });
    graph.push({
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#studio-service`,
      name: 'Ismail Sarder — AI UGC Video Ads Creative Studio',
      url: `${SITE_URL}/`,
      image: ogImageUrl,
      description: seo.description,
      priceRange: '$25 - $299',
      brand: { '@id': orgId },
      provider: { '@id': personId },
      areaServed: areaServedCountries,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        '@id': pricingCatalogId,
        name: 'AI Video Ad Production Packages (Introductory Launch Pricing)',
        itemListElement: PRICING_OFFER_ITEMS,
      },
    });
  } else if (seo.path === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${SITE_URL}/contact#contactpage`,
      url: `${SITE_URL}/contact`,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': breadcrumbId },
      mainEntity: { '@id': personId },
    });
    graph.push({
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#studio-service`,
      name: 'Ismail Sarder — AI UGC Video Ads Creative Studio',
      url: `${SITE_URL}/`,
      image: ogImageUrl,
      description: seo.description,
      priceRange: '$25 - $299',
      brand: { '@id': orgId },
      provider: { '@id': personId },
      areaServed: areaServedCountries,
      hasOfferCatalog: STUDIO_OFFER_CATALOG,
    });
  } else if (seo.serviceSchema) {
    const serviceNodeId = `${canonicalUrl}#service`;
    const matchedOffer = STUDIO_OFFER_CATALOG.itemListElement.find(
      (offer) => offer.url === canonicalUrl
    );

    graph.push({
      '@type': 'WebPage',
      '@id': webPageId,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
      },
      mainEntity: { '@id': serviceNodeId },
    });

    graph.push({
      '@type': 'Service',
      '@id': serviceNodeId,
      name: seo.serviceSchema.name,
      serviceType: seo.serviceSchema.serviceType,
      description: seo.serviceSchema.description,
      url: canonicalUrl,
      brand: { '@id': orgId },
      provider: { '@id': personId },
      areaServed: areaServedCountries,
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'E-commerce, Beauty, Fashion, SaaS Brands & Digital Marketing Agencies',
      },
      ...(matchedOffer
        ? { offers: matchedOffer }
        : { hasOfferCatalog: STUDIO_OFFER_CATALOG }),
    });
  } else {
    const studioServiceId = `${SITE_URL}/#studio-service`;
    graph.push({
      '@type': 'WebPage',
      '@id': webPageId,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
      },
      about: { '@id': personId },
      mainEntity: { '@id': studioServiceId },
    });
    graph.push({
      '@type': 'ProfessionalService',
      '@id': studioServiceId,
      name: 'Ismail Sarder — AI UGC Video Ads Creative Studio',
      url: `${SITE_URL}/`,
      image: ogImageUrl,
      description: seo.description,
      priceRange: '$25 - $299',
      brand: { '@id': orgId },
      provider: { '@id': personId },
      areaServed: areaServedCountries,
      hasOfferCatalog: STUDIO_OFFER_CATALOG,
    });
  }

  for (const vNode of videoNodes) {
    graph.push(vNode);
  }

  const resolvedFaqs =
    options.faqs && options.faqs.length > 0
      ? options.faqs
      : seo.path.startsWith('/blog/')
      ? getBlogPostByPath(seo.path)?.faqs
      : undefined;

  if (resolvedFaqs && resolvedFaqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: resolvedFaqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  return {
    seo,
    canonicalUrl,
    ogUrl,
    ogImageUrl,
    robots,
    jsonLdGraph: graph,
  };
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertAlternateLink(hreflang: string, href: string | null) {
  if (typeof document === 'undefined') return;
  const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
  const existing = document.querySelector(selector) as HTMLLinkElement | null;
  if (!href) {
    existing?.remove();
    return;
  }
  const el = existing || document.createElement('link');
  el.setAttribute('rel', 'alternate');
  el.setAttribute('hreflang', hreflang);
  el.setAttribute('href', href);
  if (!existing) document.head.appendChild(el);
}

export function applyRouteSeo(
  pathname: string,
  faqsOrOptions?: SchemaFaqItem[] | BuildSeoOptions
) {
  if (typeof document === 'undefined') return;
  const options: BuildSeoOptions = Array.isArray(faqsOrOptions)
    ? { faqs: faqsOrOptions }
    : faqsOrOptions || {};

  const { seo, canonicalUrl, ogUrl, ogImageUrl, robots, jsonLdGraph } = buildRouteSeoHeadData(
    pathname,
    options
  );

  document.title = seo.title;
  upsertMetaTag('name', 'description', seo.description);
  upsertMetaTag('name', 'robots', robots);
  upsertMetaTag('property', 'og:title', seo.title);
  upsertMetaTag('property', 'og:description', seo.description);
  upsertMetaTag('property', 'og:url', ogUrl);
  upsertMetaTag('property', 'og:image', ogImageUrl);
  upsertMetaTag('name', 'twitter:title', seo.title);
  upsertMetaTag('name', 'twitter:description', seo.description);
  upsertMetaTag('name', 'twitter:url', ogUrl);
  upsertMetaTag('name', 'twitter:image', ogImageUrl);

  const canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (canonicalUrl) {
    const el = canonicalEl || document.createElement('link');
    el.setAttribute('rel', 'canonical');
    el.setAttribute('href', canonicalUrl);
    if (!canonicalEl) document.head.appendChild(el);
    upsertAlternateLink('en', canonicalUrl);
    upsertAlternateLink('x-default', canonicalUrl);
  } else {
    canonicalEl?.remove();
    upsertAlternateLink('en', null);
    upsertAlternateLink('x-default', null);
  }

  let scriptEl = document.getElementById('dynamic-seo-schema') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'dynamic-seo-schema';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': jsonLdGraph,
  });
}

export function navigateToPath(path: string, hash?: string) {
  if (typeof window === 'undefined') return;
  const targetPath = normalizePathname(path);
  const cleanHash = hash ? hash.replace(/^#/, '') : '';
  const fullTarget = cleanHash ? `${targetPath}#${cleanHash}` : targetPath;
  window.history.pushState({}, '', fullTarget);
  window.dispatchEvent(
    new CustomEvent('app:navigate', { detail: { path: targetPath, hash: cleanHash } })
  );
  if (cleanHash) {
    requestAnimationFrame(() => {
      const targetEl = document.getElementById(cleanHash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
