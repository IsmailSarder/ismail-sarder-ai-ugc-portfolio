import type { SupabaseProject } from './supabase.ts';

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
  keywords: string;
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

export const PORTFOLIO_VIDEO_SCHEMA_ITEMS: VideoSchemaSource[] = [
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
    durationIso: 'PT28S',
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
    durationIso: 'PT26S',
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

export const ROUTE_SEO_CONFIG: Record<string, RouteSeoConfig> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'AI UGC Video Ads Creator for E-commerce | Ismail Sarder',
    description:
      'Done-for-you AI UGC & CGI product video ads for skincare, fashion and tech brands. Packages from $25. First delivery in 24–48 hours.',
    keywords:
      'AI UGC Video Ads Creator, AI UGC Video Ads, AI Video Ad Creator, AI Spokesperson Videos, CGI Product Ads, AI Product Video Ads, E-commerce Video Ads Creator, CGI Product Commercials, AI Commercial Videos, AI Video Ads for Beauty Brands, AI Video Ads for Fashion Brands',
    changefreq: 'weekly',
    priority: '1.0',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/ai-ugc-video-ads': {
    path: '/ai-ugc-video-ads',
    label: 'AI UGC Video Ads',
    title: 'AI UGC Video Ads Creator for E-Commerce | Ismail Sarder',
    description:
      'Custom AI UGC Video Ads starting at $25 for TikTok, Instagram Reels & Meta Ads. Hooks, scripts, AI presenters, captions, and multi-ratio exports.',
    keywords:
      'AI UGC Video Ads, AI UGC Video Ads Creator, E-commerce Video Ads Creator, TikTok AI UGC ads, Instagram Reels AI UGC ads',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI UGC Video Ads', path: '/ai-ugc-video-ads' },
    ],
    serviceSchema: {
      name: 'AI UGC Video Ads Creation',
      serviceType: 'AI UGC Video Ads',
      description:
        'Scroll-stopping AI-generated UGC video ads with native social pacing, custom hooks, scripts, and captions starting at $25.',
    },
  },
  '/ai-spokesperson-videos': {
    path: '/ai-spokesperson-videos',
    label: 'AI Spokesperson Videos',
    title: 'AI Spokesperson Video Ads for Brands | Ismail Sarder',
    description:
      'Realistic AI spokesperson video ads with natural voice delivery, tailored scripts, and regional English accents for Shopify, DTC, and SaaS brands.',
    keywords:
      'AI Spokesperson Video Ads, AI Video Ad Creator, AI Avatar Commercials, Direct-to-Camera AI Video Ads',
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
    title: 'CGI Product Commercials & 3D Video Ads | Ismail Sarder',
    description:
      'Cinematic CGI product commercials and 3D product animation ads starting at $45 for luxury packaging, electronics, fragrance, and footwear launches.',
    keywords:
      'CGI Product Commercials, 3D Product Animation Ads, AI Product Video Ads, Luxury CGI Product Ads',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'CGI Product Ads', path: '/cgi-product-ads' },
    ],
    serviceSchema: {
      name: 'CGI Product Commercials',
      serviceType: 'CGI Product Ads',
      description:
        'High-impact 3D CGI product advertisements crafted with realistic studio lighting and dynamic motion storytelling starting at $45.',
    },
  },
  '/ai-commercial-videos': {
    path: '/ai-commercial-videos',
    label: 'AI Commercial Videos',
    title: 'AI Commercial Videos & Brand Launch Films | Ismail Sarder',
    description:
      'Multi-scene AI Commercial Videos starting at $79 blending AI spokespersons, lifestyle product scenes, and CGI visuals. First delivery within 24–48 hours.',
    keywords:
      'AI Commercial Videos, AI Brand Commercials, Multi-Scene AI Video Ads, E-commerce Hero Commercial Video',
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
    title: 'AI Video Ads for Beauty & Skincare | Ismail Sarder',
    description:
      'AI Video Ads for beauty, cosmetics & skincare brands. Sensory product demos, routine hooks, and social creatives for Shopify and DTC brands.',
    keywords:
      'AI Video Ads for Beauty Brands, Skincare AI UGC Video Ads, Cosmetics AI Product Video Ads',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Beauty Video Ads', path: '/beauty-video-ads' },
    ],
    serviceSchema: {
      name: 'AI Video Ads for Beauty & Skincare Brands',
      serviceType: 'Beauty & Skincare Video Advertising',
      description:
        'Tailored AI UGC testimonials and product texture demonstrations built for modern skincare and cosmetic brands.',
    },
  },
  '/fashion-video-ads': {
    path: '/fashion-video-ads',
    label: 'Fashion Video Ads',
    title: 'AI Video Ads for Fashion & Lifestyle | Ismail Sarder',
    description:
      'AI Video Ads for fashion, apparel & lifestyle brands. Capsule wardrobe UGC, outfit transitions, and editorial video creatives for Reels & TikTok.',
    keywords:
      'AI Video Ads for Fashion Brands, Apparel AI UGC Ads, Lifestyle Video Ads Creator',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Fashion Video Ads', path: '/fashion-video-ads' },
    ],
    serviceSchema: {
      name: 'AI Video Ads for Fashion & Lifestyle Brands',
      serviceType: 'Fashion Video Advertising',
      description:
        'Dynamic apparel storytelling, styling transitions, and lifestyle video creatives for modern fashion labels.',
    },
  },
  '/portfolio': {
    path: '/portfolio',
    label: 'Portfolio',
    title: 'AI UGC & CGI Video Ads Portfolio | Ismail Sarder',
    description:
      'Watch AI UGC video ads, AI spokesperson concepts, product demonstrations, and CGI product commercials created by Ismail Sarder.',
    keywords:
      'AI UGC Video Ads Portfolio, AI Video Ad Examples, CGI Product Ads Portfolio, AI Product Video Ads',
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
    keywords:
      'Ismail Sarder, AI UGC Video Ads Creator, Creative Strategist, E-commerce Video Ads Creator',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Hire Ismail Sarder | AI UGC & Video Ad Project Brief',
    description:
      'Submit your project brief or negotiate a custom AI UGC, CGI Product Ad, or Commercial Video package. Packages start at $25 for first 3–5 clients.',
    keywords:
      'Hire AI UGC Video Ads Creator, Contact Ismail Sarder, Request AI Video Ad Quote',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
};

export const NOT_FOUND_SEO: RouteSeoConfig = {
  path: '/404',
  label: 'Page Not Found',
  title: 'Page Not Found (404) | Ismail Sarder AI UGC Studio',
  description:
    'The requested page could not be found. Explore AI UGC Video Ads, CGI Product Commercials, Portfolio, Services, or submit a project inquiry.',
  keywords: 'AI UGC Video Ads Creator, Ismail Sarder',
  robots: 'noindex, follow',
  breadcrumbs: [{ name: 'Home', path: '/' }],
};

export const ADMIN_SEO: RouteSeoConfig = {
  path: '/admin',
  label: 'Admin Dashboard',
  title: 'Admin Login | Ismail Sarder Studio',
  description: 'Restricted studio administration portal.',
  keywords: 'Ismail Sarder Studio Admin',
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
      const rawTitle = (p.title || '').trim();
      const safeTitle =
        rawTitle && !rawTitle.toLowerCase().startsWith('create a ')
          ? rawTitle
          : `${p.category || 'AI Video Ad'} Showcase`;

      list.push({
        id: `video-${p.id}`,
        name: safeTitle,
        description:
          (p.description || '').trim() ||
          `${p.category} production created by Ismail Sarder AI UGC Studio.`,
        category: p.category || 'AI UGC Video Ads',
        thumbnailUrl:
          p.thumbnail_url && p.thumbnail_url.startsWith('http')
            ? p.thumbnail_url
            : `${SITE_URL}/images/og-share-card.jpg`,
        contentUrl: p.video_url,
        durationIso: parseDurationToIso(p.duration),
        aspectRatio: p.aspect_ratio || '9:16',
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
  const seo = getRouteSeo(pathname);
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
  } else if (seo.path === '/') {
    const featuredProjectVideos = projectVideos.filter((v) => v.routeMatch.includes('/'));
    const showcaseVideos =
      featuredProjectVideos.length > 0 ? featuredProjectVideos : projectVideos.slice(0, 5);
    matchingVideos = [...introVideos, ...showcaseVideos].slice(0, 6);
  } else if (seo.path === '/about') {
    matchingVideos = introVideos;
  } else if (seo.path === '/contact') {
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

  if (options.faqs && options.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: options.faqs.map((f) => ({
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
  upsertMetaTag('name', 'keywords', seo.keywords);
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
