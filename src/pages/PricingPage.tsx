import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Check } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { Pricing, PRICING_CATEGORIES } from '../components/Pricing.tsx';
import { ROUTE_SEO_CONFIG, navigateToPath, SchemaFaqItem } from '../lib/seo.ts';

export const PRICING_FAQS: SchemaFaqItem[] = [
  {
    question: 'What do AI UGC, CGI, and AI Commercial packages cost?',
    answer:
      'Introductory launch pricing for the first three to five client partnerships starts at $25 for AI UGC Video Ads (Growth $55, Pro $99), $45 for AI CGI Product Ads (Growth $95, Pro $179), and $79 for AI Commercial Videos (Growth $149, Premium $299). Custom multi-video bundles are negotiable via the project brief.',
  },
  {
    question: 'What deliverables are included inside every video ad package?',
    answer:
      'Every package includes creative scripting or 3D visual direction, AI voiceover and sound design where applicable, burned-in captions on social tiers, clean HD or 4K MP4 masters formatted for requested aspect ratios (9:16, 4:5, 1:1, or 16:9), and first delivery within 24–48 hours after asset intake.',
  },
  {
    question: 'How many revision rounds are included with each tier?',
    answer:
      'Starter AI UGC ($25) and Starter CGI ($45) packages include one structured revision round. Growth ($55 / $95 / $149), Pro ($99 / $179), and Starter Commercial ($79) include two revision rounds per video, while Premium Commercial ($299) includes three revision rounds for copy, caption timing, audio mix, or pacing updates.',
  },
  {
    question: 'Are commercial paid-social usage rights included in these rates?',
    answer:
      'Yes. All listed packages grant perpetual commercial advertising rights across TikTok, Instagram Reels, Meta Facebook Feeds, YouTube, and Shopify product pages with zero recurring creator royalties or licensing renewals. Note that AI-generated creators are used, so brands should review Meta and TikTok current AI-content policies before publishing.',
  },
  {
    question: 'How do scheduling, custom quotes, and payment work for international brands?',
    answer:
      'Submit your product URL, photos, and chosen tier via the Contact brief or WhatsApp. Once scope, deliverables, and payment terms are confirmed directly—whether selecting a fixed package or negotiating a custom multi-SKU bundle—production begins immediately upon receiving your requirements and assets.',
  },
];

interface PricingPageProps {
  onSelectPackage: (
    packageName: string,
    isNegotiation?: boolean,
    serviceName?: string
  ) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onSelectPackage }) => {
  const seo = ROUTE_SEO_CONFIG['/pricing'];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(path);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#090A0B]">
      {/* Hero & Answer-First Intro */}
      <section className="pb-12 sm:pb-16 border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={seo?.breadcrumbs || [{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }]} />

          <div className="max-w-4xl space-y-5">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
              Transparent Launch Rates · First 3–5 Clients
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold font-heading text-[#F5F5F0] tracking-tight leading-[1.08] [text-wrap:balance]">
              AI UGC, CGI &amp; Commercial Video Ad Pricing
            </h1>

            <p className="text-base sm:text-lg text-[#F5F5F0]/90 leading-relaxed max-w-3xl">
              Introductory video ad packages start at $25 for AI UGC, $45 for 3D CGI product ads, and $79 for multi-scene AI brand commercials—reserved for the first three to five partner brands. Every tier includes scripting or visual direction, 1–3 revision rounds, multi-ratio MP4 exports, commercial usage rights, and fast delivery after asset intake.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="px-6 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all shadow-lg shadow-[#C7F36B]/20 flex items-center justify-center gap-2"
              >
                <span>Go to Project Brief &amp; Contact</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#pricing"
                className="px-6 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#F5F5F0] hover:text-[#C7F36B] bg-[#171C19] border border-[#2A332B] hover:border-[#C7F36B]/50 rounded-md transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Interactive Tiers</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Visible Package Comparison Table */}
      <section className="py-14 sm:py-18 bg-[#111514] border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
              Full Rate Card Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
              Compare All 9 Introductory Video Ad Packages
            </h2>
            <p className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
              Every package below includes commercial paid-social rights, digital production without physical shipping, and tailored exports for your target ad platforms.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#2A332B] bg-[#171C19]">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-[#2A332B] bg-[#090A0B]/60 text-[11px] font-mono uppercase tracking-wider text-[#C7F36B]">
                  <th className="py-3.5 px-4">Service Category</th>
                  <th className="py-3.5 px-4">Tier</th>
                  <th className="py-3.5 px-4">Rate (USD)</th>
                  <th className="py-3.5 px-4">Deliverables</th>
                  <th className="py-3.5 px-4">Duration</th>
                  <th className="py-3.5 px-4">Revisions</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A332B]/70 text-xs sm:text-sm">
                {PRICING_CATEGORIES.flatMap((category) =>
                  category.tiers.map((tier) => (
                    <tr
                      key={tier.id}
                      id={tier.id}
                      className="hover:bg-[#111514]/80 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-medium text-[#F5F5F0]">
                        {category.tabLabel}
                      </td>
                      <td className="py-3.5 px-4 text-[#F5F5F0]">
                        <span className="font-bold font-heading">{tier.name}</span>
                        {tier.isPopular && (
                          <span className="ml-2 text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#C7F36B]/15 text-[#C7F36B] border border-[#C7F36B]/30">
                            Popular
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-[#C7F36B]">
                        ${tier.price}
                      </td>
                      <td className="py-3.5 px-4 text-[#A0A89F]">{tier.videosSummary}</td>
                      <td className="py-3.5 px-4 text-[#A0A89F]">{tier.durationSummary}</td>
                      <td className="py-3.5 px-4 text-[#A0A89F]">{tier.revisionsSummary}</td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectPackage(tier.fullLabel, false, category.serviceName)
                          }
                          className="px-3 py-1.5 rounded bg-[#090A0B] hover:bg-[#C7F36B] text-[#F5F5F0] hover:text-[#090A0B] border border-[#2A332B] hover:border-[#C7F36B] text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Select ${tier.price}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Existing Interactive Tier Breakdown Component */}
      <Pricing onSelectPackage={onSelectPackage} />

      {/* Pricing FAQs */}
      <section className="py-14 sm:py-20 bg-[#111514] border-t border-b border-[#2A332B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block mb-2">
              Pricing Questions &amp; Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
              FREQUENTLY ASKED PRICING QUESTIONS
            </h2>
          </div>

          <div className="space-y-3">
            {PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              const buttonId = `pricing-faq-btn-${idx}`;
              const panelId = `pricing-faq-panel-${idx}`;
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

      {/* Final CTA Banner Linking Directly to /contact */}
      <section className="pt-14 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#171C19] border border-[#C7F36B]/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#C7F36B] uppercase font-semibold">
                <Check className="w-4 h-4" />
                <span>Ready to Start Production</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-[#F5F5F0]">
                Lock In an Introductory Launch Rate or Request a Custom Quote
              </h2>
              <p className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
                Send your product link, high-resolution photos, and target package through the Contact brief to get started.
              </p>
            </div>

            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="px-6 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all shadow-md flex items-center gap-2 shrink-0"
            >
              <span>Continue to Contact Brief</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
