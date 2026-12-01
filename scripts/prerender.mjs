import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { build as viteBuild } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonScript(obj) {
  return JSON.stringify(obj, null, 2).replace(/<\/script>/gi, '<\\/script>');
}

function injectRouteDocument({
  baseHtml,
  renderedAppHtml,
  headData,
}) {
  const { seo, canonicalUrl, ogUrl, ogImageUrl, robots, jsonLdGraph } = headData;
  let html = baseHtml;

  // 1. Inject prerendered React DOM inside <div id="root">
  const rootMarker = '<div id="root"></div>';
  if (!html.includes(rootMarker)) {
    throw new Error('Could not locate <div id="root"></div> in built dist/index.html');
  }
  html = html.replace(rootMarker, `<div id="root">${renderedAppHtml}</div>`);

  // 2. Replace route-specific <title>, meta description, robots
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(seo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeHtmlAttr(robots)}" />`
  );

  // 3. Canonical + hreflang handling (strictly omit canonical & hreflang on noindex / 404 / admin)
  if (canonicalUrl) {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
    );
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/,
      `<link rel="alternate" hreflang="en" href="${escapeHtmlAttr(canonicalUrl)}" />`
    );
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/,
      `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(canonicalUrl)}" />`
    );
  } else {
    html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/g, '');
    html = html.replace(/\s*<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/g, '');
    html = html.replace(/\s*<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/g, '');
  }

  // 4. Open Graph & Twitter Card updates
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtmlAttr(ogUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${escapeHtmlAttr(ogUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`
  );

  // 5. Replace JSON-LD block with route-specific validated Schema.org graph
  const jsonLdPayload = {
    '@context': 'https://schema.org',
    '@graph': jsonLdGraph,
  };
  // Validate serializability before writing
  JSON.parse(JSON.stringify(jsonLdPayload));

  html = html.replace(
    /<script id="dynamic-seo-schema" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="dynamic-seo-schema" type="application/ld+json">\n${escapeJsonScript(jsonLdPayload)}\n    </script>`
  );

  return html;
}

function generateSitemapXml({
  siteUrl,
  routeConfig,
  indexablePaths,
  latestProjectDate,
  blogPosts,
  buildDate,
}) {
  const blogDateByPath = new Map(
    (blogPosts || []).map((post) => [
      `/blog/${post.slug}`,
      (post.updatedAt || post.publishedAt || buildDate).slice(0, 10),
    ])
  );
  const latestBlogDate =
    (blogPosts || []).reduce((latest, post) => {
      const candidate = (post.updatedAt || post.publishedAt || '').slice(0, 10);
      return candidate > latest ? candidate : latest;
    }, '') || buildDate;

  const urls = indexablePaths.map((routePath) => {
    const cfg = routeConfig[routePath];
    const loc = routePath === '/' ? `${siteUrl}/` : `${siteUrl}${routePath}`;
    const lastmod =
      routePath === '/' || routePath === '/portfolio'
        ? latestProjectDate
        : routePath === '/blog'
        ? latestBlogDate
        : blogDateByPath.get(routePath) || buildDate;

    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${cfg.changefreq || 'weekly'}</changefreq>`,
      `    <priority>${cfg.priority || '0.8'}</priority>`,
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

function updateLlmsTxtWithBlogPosts({ siteUrl, blogPosts }) {
  const publicLlmsPath = path.join(PUBLIC_DIR, 'llms.txt');
  const distLlmsPath = path.join(DIST_DIR, 'llms.txt');
  if (!fs.existsSync(publicLlmsPath)) return;

  const startMarker = '<!-- BLOG_POSTS_START -->';
  const endMarker = '<!-- BLOG_POSTS_END -->';
  const currentContent = fs.readFileSync(publicLlmsPath, 'utf-8');
  if (!currentContent.includes(startMarker) || !currentContent.includes(endMarker)) return;

  const lines = [
    `- Blog Index: ${siteUrl}/blog`,
    ...(blogPosts || []).map(
      (post) => `- ${post.title}: ${siteUrl}/blog/${post.slug} — ${post.description}`
    ),
  ];

  const updatedBlock = `${startMarker}\n${lines.join('\n')}\n${endMarker}`;
  const nextContent = currentContent.replace(
    new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`),
    updatedBlock
  );

  fs.writeFileSync(publicLlmsPath, nextContent, 'utf-8');
  if (fs.existsSync(DIST_DIR)) {
    fs.writeFileSync(distLlmsPath, nextContent, 'utf-8');
  }
}

async function runPrerender() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html missing. Run vite client build before prerender.');
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

  // 1. Compile SSR entry using Vite so hashed assets, Tailwind/CSS, and TS resolve identically
  await viteBuild({
    root: ROOT_DIR,
    logLevel: 'silent',
    build: {
      ssr: path.join(ROOT_DIR, 'src/entry-server.tsx'),
      outDir: SSR_DIR,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: 'entry-server.mjs',
        },
      },
    },
  });

  const ssrEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.mjs')).href;
  const ssr = await import(ssrEntryUrl);

  // 2. Fetch live published Supabase portfolio records & intro video for dynamic VideoObject & Sitemap lastmod
  let liveProjects = [];
  let liveIntroVideo = null;

  try {
    const [projRes, introRes] = await Promise.all([
      ssr.portfolioService.getPublishedProjects(),
      ssr.introVideoService.getIntroVideoSettings(),
    ]);
    liveProjects = projRes?.data || [];
    liveIntroVideo = introRes || null;
    console.log(
      `[prerender] Loaded ${liveProjects.length} portfolio projects (fromDB=${Boolean(
        projRes?.isFromDatabase
      )}) and introVideo=${Boolean(liveIntroVideo?.video_url)}`
    );
  } catch (err) {
    console.warn('[prerender] Live Supabase fetch fallback:', err?.message || err);
  }

  const buildDate = new Date().toISOString().slice(0, 10);

  // Compute accurate latest date from live Supabase rows or current ISO date
  const latestTimestamp = liveProjects.reduce((maxTs, p) => {
    const t = Date.parse(p.updated_at || p.created_at || '');
    return Number.isFinite(t) && t > maxTs ? t : maxTs;
  }, 0);
  const latestProjectDate =
    latestTimestamp > 0
      ? new Date(latestTimestamp).toISOString().slice(0, 10)
      : buildDate;

  // 3. Render every indexable public route + 404 + admin
  const allTargets = [
    ...ssr.INDEXABLE_PATHS.map((p) => ({ routePath: p, kind: 'public' })),
    { routePath: '/404', kind: '404' },
    { routePath: '/admin', kind: 'admin' },
  ];

  const seenTitles = new Map();
  const seenDescriptions = new Map();

  for (const target of allTargets) {
    const { routePath, kind } = target;
    const serviceData = ssr.SERVICE_LANDING_PAGES[routePath];
    const blogPost = routePath.startsWith('/blog/') ? ssr.getBlogPostByPath(routePath) : undefined;
    const faqs = serviceData
      ? serviceData.faqs
      : blogPost
      ? blogPost.faqs
      : routePath === '/'
      ? ssr.HOMEPAGE_FAQS
      : routePath === '/pricing'
      ? ssr.PRICING_FAQS
      : routePath === '/ai-ugc-ads-for-shopify'
      ? ssr.SHOPIFY_ADS_FAQS
      : undefined;

    const headData = ssr.buildRouteSeoHeadData(routePath, {
      faqs,
      projects: liveProjects,
      introVideo: liveIntroVideo,
    });

    const renderedAppHtml = await ssr.renderRouteHtml(routePath, {
      initialIntroVideo: liveIntroVideo,
      initialProjects: liveProjects,
    });
    const fullHtml = injectRouteDocument({
      baseHtml,
      renderedAppHtml,
      headData,
    });

    // Strict self-verification assertions per generated page
    const h1Count = (renderedAppHtml.match(/<h1[\s>]/gi) || []).length;
    if (kind === 'public' && h1Count !== 1) {
      throw new Error(`[prerender] Expected exactly 1 <h1> on ${routePath}, found ${h1Count}`);
    }
    if (kind === '404' && h1Count < 1) {
      throw new Error(`[prerender] Missing <h1> in prerendered HTML for route ${routePath}`);
    }
    if (kind === 'public') {
      if (!headData.canonicalUrl || !fullHtml.includes(`<link rel="canonical" href="${escapeHtmlAttr(headData.canonicalUrl)}"`)) {
        throw new Error(`[prerender] Missing self-referencing canonical URL on ${routePath}`);
      }
      if (seenTitles.has(headData.seo.title)) {
        throw new Error(`[prerender] Duplicate <title> on ${routePath} and ${seenTitles.get(headData.seo.title)}`);
      }
      seenTitles.set(headData.seo.title, routePath);

      if (seenDescriptions.has(headData.seo.description)) {
        throw new Error(`[prerender] Duplicate meta description on ${routePath} and ${seenDescriptions.get(headData.seo.description)}`);
      }
      seenDescriptions.set(headData.seo.description, routePath);
    }
    if ((kind === '404' || kind === 'admin') && fullHtml.includes('rel="canonical"')) {
      throw new Error(`[prerender] ${routePath} must not contain a canonical link tag`);
    }
    if ((kind === '404' || kind === 'admin') && !fullHtml.includes('noindex')) {
      throw new Error(`[prerender] ${routePath} must include noindex robots directive`);
    }

    let outputFile;
    if (routePath === '/') {
      outputFile = path.join(DIST_DIR, 'index.html');
    } else if (kind === '404') {
      outputFile = path.join(DIST_DIR, '404.html');
    } else {
      const subDir = path.join(DIST_DIR, routePath.replace(/^\/+/, ''));
      fs.mkdirSync(subDir, { recursive: true });
      outputFile = path.join(subDir, 'index.html');
    }

    fs.writeFileSync(outputFile, fullHtml, 'utf-8');
    console.log(`[prerender] Wrote ${path.relative(ROOT_DIR, outputFile)} (${headData.jsonLdGraph.length} schema nodes, h1=${h1Count})`);
  }

  // 4. Generate dynamic XML sitemap & update llms.txt blog entries from indexable routes
  const sitemapXml = generateSitemapXml({
    siteUrl: ssr.SITE_URL,
    routeConfig: ssr.ROUTE_SEO_CONFIG,
    indexablePaths: ssr.INDEXABLE_PATHS,
    latestProjectDate,
    blogPosts: ssr.BLOG_POSTS,
    buildDate,
  });

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`[prerender] Generated sitemap.xml with ${ssr.INDEXABLE_PATHS.length} indexable routes`);

  updateLlmsTxtWithBlogPosts({
    siteUrl: ssr.SITE_URL,
    blogPosts: ssr.BLOG_POSTS,
  });
  console.log(`[prerender] Synced llms.txt with ${ssr.BLOG_POSTS.length} blog post(s)`);

  // 5. Cleanup temporary SSR directory
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

runPrerender().catch((err) => {
  console.error('[prerender] Failed:', err);
  try {
    fs.rmSync(SSR_DIR, { recursive: true, force: true });
  } catch {
    // Ignore cleanup errors
  }
  process.exit(1);
});
