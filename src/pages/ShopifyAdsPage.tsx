import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  ShieldAlert,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { ROUTE_SEO_CONFIG, navigateToPath, SchemaFaqItem } from '../lib/seo.ts';

export const SHOPIFY_ADS_FAQS: SchemaFaqItem[] = [
  {
    question: 'What do Shopify store owners need to send to start an AI UGC video ad?',
    answer:
      'Share your Shopify product page URL, clean high-resolution product photos showing front and detail angles, your target country (such as the USA, UK, Canada, Australia, UAE, or Europe), and the main customer problem or product benefit you want emphasized in the opening hook.',
  },
  {
    question: 'How does production work without shipping physical Shopify inventory?',
    answer:
      'Instead of mailing boxes and waiting on parcel delivery, we write a direct-response script from your store copy, generate realistic AI presenter scenes and regional voiceover, pair them with visual edits of your product imagery, add safe-zone captions, and export launch-ready MP4 videos.',
  },
  {
    question: 'How do AI UGC ads for Shopify compare to traditional creator seeding?',
    answer:
      'Traditional creator seeding requires packing inventory, paying courier costs, negotiating individual licensing terms, and waiting weeks for reshoots. AI UGC starts at $25 (Growth $55, Pro $99) from existing product photos, avoids physical shipping delays, includes 1–2 revision rounds, and scales across SKUs cleanly.',
  },
  {
    question: 'Can I test multiple hooks and product angles on the same Shopify SKU?',
    answer:
      'Yes. Growth ($55) delivers two videos with two opening hook options per video, while Pro ($99) produces four distinct creative angles with two hooks apiece. Media buyers can compare problem-led, demonstration, and curiosity openers directly inside social ad tests.',
  },
  {
    question: 'Which aspect ratios and file formats are delivered for Shopify and social feeds?',
    answer:
      'Completed videos are delivered as crisp MP4 masters formatted for 9:16 vertical (TikTok, Instagram Reels, YouTube Shorts), 4:5 portrait (Meta Facebook and Instagram Feeds), 1:1 square carousels, and 16:9 widescreen sections on Shopify product or collection pages.',
  },
  {
    question: 'What should Shopify merchants check regarding Meta and TikTok AI-content policies?',
    answer:
      'Because realistic AI-generated creators and synthetic voiceovers are used in production, merchants should review the latest Meta and TikTok AI-content labeling rules and advertising policies before publishing paid campaigns, and verify that visual claims accurately represent the shipped item.',
  },
];

interface ShopifyAdsPageProps {
  onBookService: (serviceName: string) => void;
}

export const ShopifyAdsPage: React.FC<ShopifyAdsPageProps> = ({ onBookService }) => {
  const seo = ROUTE_SEO_CONFIG['/ai-ugc-ads-for-shopify'];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(path);
  };

  const whatYouGetItems = [
    {
      title: 'Direct-Response Hook & Scriptwriting',
      description:
        'Opening hooks built around real customer objections, comparison moments, and clear product value pulled from your Shopify listing.',
    },
    {
      title: 'AI-Generated Creators & Localized Voice',
      description:
        'Presenter-style AI video segments paired with natural US, UK, Canadian, Australian, or neutral English delivery and clean audio.',
    },
    {
      title: 'Storefront Photo Integration & B-Roll',
      description:
        'High-resolution Shopify product shots, packaging details, and motion callouts edited tightly with dynamic safe-zone captions.',
    },
    {
      title: 'Multi-Ratio MP4s & Commercial Rights',
      description:
        'Launch-ready exports across 9:16, 4:5, 1:1, and 16:9 with perpetual paid-social and product-page commercial usage rights.',
    },
  ];

  const fourSteps = [
    {
      step: '01',
      title: 'Share Shopify Product Link & Photos',
      detail: 'Send your live product URL, high-resolution images, target region, and any angle notes.',
    },
    {
      step: '02',
      title: 'Script & Hook Structuring',
      detail: 'Direct-response scriptwriting focused on first-three-second attention and clear product benefits.',
    },
    {
      step: '03',
      title: 'AI Video & Voice Production',
      detail: 'Generating AI presenter segments, natural voiceover, product B-roll pacing, music, and captions.',
    },
    {
      step: '04',
      title: 'Revisions & Multi-Ratio Delivery',
      detail: 'Review your cut, apply included revisions (1–2 rounds), and download final MP4 masters.',
    },
  ];

  const suitedProducts = [
    {
      category: 'Skincare, Serums & Cosmetics',
      note: 'Routine explainers, ingredient clarity, lightweight texture highlights, and dropper visuals.',
    },
    {
      category: 'Apparel, Streetwear & Footwear',
      note: 'Fit-check hooks, styling versatility angles, fabric close-ups, and colorway showcases.',
    },
    {
      category: 'Audio, Tech & Desk Gadgets',
      note: 'Feature breakdowns, problem-solution setups, unboxing-style pacing, and lifestyle framing.',
    },
    {
      category: 'Home, Wellness & Everyday Accessories',
      note: 'Compact demonstration hooks showing how an item simplifies daily routines without physical shipping.',
    },
  ];

  const comparisonRows = [
    {
      factor: 'Starting Rate',
      aiUgc: 'Transparent tiers from $25 (Growth $55, Pro $99)',
      traditional: 'Higher per-video talent rates plus agency or licensing fees',
    },
    {
      factor: 'Inventory Shipping',
      aiUgc: 'Not required — works directly from Shopify URL & photos',
      traditional: 'Requires packing products and waiting for international delivery',
    },
    {
      factor: 'Turnaround',
      aiUgc: 'Fast digital production (first delivery within 24–48 hours)',
      traditional: 'Multi-week cycles spanning shipping, filming, and reshoots',
    },
    {
      factor: 'Revisions',
      aiUgc: '1–2 digital revision rounds included per package',
      traditional: 'Usually limited to minor edits unless re-booked',
    },
    {
      factor: 'SKU & Hook Scaling',
      aiUgc: 'Easy to test multiple opening hooks and regional English accents',
      traditional: 'Requires coordinating and paying separate creators per angle',
    },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#090A0B]">
      {/* Page Hero */}
      <section className="pb-14 sm:pb-16 border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={
              seo?.breadcrumbs || [
                { name: 'Home', path: '/' },
                { name: 'AI UGC Ads for Shopify', path: '/ai-ugc-ads-for-shopify' },
              ]
            }
          />

          <div className="max-w-4xl space-y-5">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
              E-Commerce · Shopify Creative Production
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold font-heading text-[#F5F5F0] tracking-tight leading-[1.08] [text-wrap:balance]">
              AI UGC Ads for Shopify Stores Without Inventory Shipping
            </h1>

            <p className="text-base sm:text-lg text-[#F5F5F0]/90 leading-relaxed max-w-3xl">
              Done-for-you AI UGC video ads turn your Shopify product URL and store photos into scripted vertical Reels, TikToks, and Meta feed creatives using AI-generated creators. Skip inventory shipping delays, compare multiple opening hooks quickly, receive ad-ready MP4s starting at $25, and always check Meta and TikTok current AI-content policies before publishing.
            </p>

            <div className="inline-flex items-start sm:items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#111514] border border-[#2A332B] text-xs text-[#A0A89F]">
              <Globe className="w-4 h-4 text-[#C7F36B] shrink-0 mt-0.5 sm:mt-0" />
              <span>
                Produced for Shopify stores selling in the USA, UK, Canada, Australia, UAE, and Europe.
              </span>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onBookService('AI UGC Video Ads')}
                className="px-6 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all shadow-lg shadow-[#C7F36B]/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start a Shopify Video Brief</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="/pricing"
                onClick={(e) => handleLinkClick(e, '/pricing')}
                className="px-6 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#F5F5F0] hover:text-[#C7F36B] bg-[#171C19] border border-[#2A332B] hover:border-[#C7F36B]/50 rounded-md transition-all flex items-center justify-center gap-2"
              >
                <span>View All Packages ($25+)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: What You Get */}
      <section className="py-14 sm:py-18 bg-[#111514] border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
              01 · Deliverables
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
              What You Get for Your Shopify Product Catalog
            </h2>
            <p className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
              Built strictly around video creative production—delivering tested hook formats your team can upload directly to social ad managers or Shopify product sections.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whatYouGetItems.map((feat) => (
              <article
                key={feat.title}
                className="p-5 rounded-xl bg-[#171C19] border border-[#2A332B] space-y-2"
              >
                <div className="flex items-start gap-2 text-[#C7F36B]">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  <h3 className="text-sm sm:text-base font-bold font-heading text-[#F5F5F0]">
                    {feat.title}
                  </h3>
                </div>
                <p className="text-xs text-[#A0A89F] leading-relaxed">{feat.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: How It Works in 4 Steps */}
      <section className="py-14 sm:py-18 bg-[#090A0B] border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
              02 · Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
              How It Works in 4 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {fourSteps.map((item) => (
              <div
                key={item.step}
                className="p-5 rounded-xl bg-[#171C19] border border-[#2A332B] space-y-2.5"
              >
                <span className="text-xl font-extrabold font-heading text-[#C7F36B] tabular-nums block">
                  {item.step}
                </span>
                <h3 className="text-sm sm:text-base font-bold font-heading text-[#F5F5F0]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A0A89F] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Which Products Suit It + Comparison Table + Policy Reminder */}
      <section className="py-14 sm:py-18 bg-[#111514] border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Which Products Suit It */}
          <div className="space-y-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
                03 · Best-Fit Catalog Categories
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
                Which Shopify Products Suit AI UGC Video Ads Best
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suitedProducts.map((prod) => (
                <div
                  key={prod.category}
                  className="p-5 rounded-xl bg-[#171C19] border border-[#2A332B] space-y-1.5"
                >
                  <h3 className="text-sm sm:text-base font-bold font-heading text-[#F5F5F0]">
                    {prod.category}
                  </h3>
                  <p className="text-xs text-[#A0A89F] leading-relaxed">{prod.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Table (no invented prices) */}
          <div className="space-y-5">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
                AI UGC vs. Traditional Creator Seeding for Shopify
              </h2>
              <p className="text-xs sm:text-sm text-[#A0A89F]">
                Compare production speed, shipping logistics, and revision workflow before ordering your next test batch.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#2A332B] bg-[#171C19]">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-[#2A332B] bg-[#090A0B]/60 text-[11px] font-mono uppercase tracking-wider text-[#C7F36B]">
                    <th className="py-3.5 px-4">Comparison Factor</th>
                    <th className="py-3.5 px-4">AI UGC for Shopify</th>
                    <th className="py-3.5 px-4">Traditional Creator Seeding</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A332B]/70 text-xs sm:text-sm">
                  {comparisonRows.map((row) => (
                    <tr key={row.factor}>
                      <td className="py-3.5 px-4 font-semibold text-[#F5F5F0]">{row.factor}</td>
                      <td className="py-3.5 px-4 text-[#F5F5F0]">{row.aiUgc}</td>
                      <td className="py-3.5 px-4 text-[#A0A89F]">{row.traditional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Platform AI-Content Policy Reminder */}
            <div className="p-5 rounded-xl bg-[#171C19] border border-[#C7F36B]/30 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#C7F36B] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
                <strong className="text-[#F5F5F0]">Platform Policy Note:</strong>{' '}
                AI-generated creators and synthetic voiceovers are used throughout production. Before running paid campaigns, always check Meta and TikTok&apos;s current AI-content disclosure rules and advertising policies, and confirm visual product details accurately reflect your shipped Shopify item.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Unique FAQs (SSR DOM Crawlable Grid-Rows Accordion) */}
      <section className="py-14 sm:py-20 bg-[#090A0B] border-b border-[#2A332B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block mb-2">
              Shopify Questions &amp; Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-3">
            {SHOPIFY_ADS_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              const buttonId = `shopify-faq-btn-${idx}`;
              const panelId = `shopify-faq-panel-${idx}`;
              return (
                <div
                  key={faq.question}
                  className="bg-[#171C19] border border-[#2A332B] rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    id={buttonId}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <h3 className="text-sm sm:text-base font-bold font-heading text-[#F5F5F0]">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C7F36B] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-[#A0A89F] leading-relaxed border-t border-[#2A332B]/70 pt-3">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Links (/pricing & /beauty-video-ads) + CTA */}
      <section className="pt-14 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold font-heading text-[#F5F5F0] mb-5">
              Explore Related Pages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="/pricing"
                onClick={(e) => handleLinkClick(e, '/pricing')}
                className="p-5 rounded-xl bg-[#171C19] border border-[#2A332B] hover:border-[#C7F36B]/60 transition-colors group flex items-start justify-between gap-3"
              >
                <div>
                  <h3 className="text-sm font-bold font-heading text-[#F5F5F0] group-hover:text-[#C7F36B] transition-colors">
                    AI UGC Ad Pricing &amp; Packages
                  </h3>
                  <p className="text-xs text-[#A0A89F] mt-1">
                    Compare Starter ($25), Growth ($55), Pro ($99), CGI, and Commercial video packages.
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#C7F36B] shrink-0" />
              </a>

              <a
                href="/beauty-video-ads"
                onClick={(e) => handleLinkClick(e, '/beauty-video-ads')}
                className="p-5 rounded-xl bg-[#171C19] border border-[#2A332B] hover:border-[#C7F36B]/60 transition-colors group flex items-start justify-between gap-3"
              >
                <div>
                  <h3 className="text-sm font-bold font-heading text-[#F5F5F0] group-hover:text-[#C7F36B] transition-colors">
                    AI UGC Ads for Skincare &amp; Beauty Brands
                  </h3>
                  <p className="text-xs text-[#A0A89F] mt-1">
                    Routine hooks, texture reveals, and social creatives built for beauty Shopify stores.
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#C7F36B] shrink-0" />
              </a>
            </div>
          </div>

          <div className="p-8 sm:p-10 rounded-2xl bg-[#171C19] border border-[#C7F36B]/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-[#F5F5F0]">
                Ready to Turn Your Shopify Product URL Into Ad Creatives?
              </h2>
              <p className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
                Start with a $25 Starter test ad or request a custom multi-SKU Shopify creative bundle.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onBookService('AI UGC Video Ads')}
              className="px-6 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all shadow-md flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>Request a Project Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
