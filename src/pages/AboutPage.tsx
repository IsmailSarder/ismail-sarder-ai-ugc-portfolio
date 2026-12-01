import React from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, Ban } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { About } from '../components/About.tsx';
import { WhyWorkWithMe } from '../components/WhyWorkWithMe.tsx';
import { WhatClientsReceive } from '../components/WhatClientsReceive.tsx';
import { ROUTE_SEO_CONFIG, SAME_AS, navigateToPath } from '../lib/seo.ts';

interface AboutPageProps {
  onOpenInquiry: () => void;
}

function formatProfileLabel(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host.includes('linkedin.com')) return `LinkedIn (${parsed.pathname.replace(/^\//, '')})`;
    if (host.includes('fiverr.com')) return 'Fiverr';
    if (host.includes('upwork.com')) return 'Upwork';
    if (host.includes('gumroad.com')) return 'Gumroad';
    if (host.includes('behance.net')) return 'Behance';
    return host;
  } catch {
    return rawUrl;
  }
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenInquiry }) => {
  const seo = ROUTE_SEO_CONFIG['/about'];
  const externalProfiles = SAME_AS.filter((url) => url.startsWith('http'));

  const workflowStages = [
    {
      step: '01',
      title: 'Scripting',
      detail: 'Direct-response hooks, problem-solution angles, and product benefit scripts built around your product URL and buyer notes.',
    },
    {
      step: '02',
      title: 'AI Video Generation',
      detail: 'AI-generated presenter scenes and 3D CGI product visuals produced from your high-resolution product photos—no sample shipping needed.',
    },
    {
      step: '03',
      title: 'AI Voice',
      detail: 'Natural AI voiceover delivery tailored to US, UK, Canadian, Australian, or neutral international English pacing.',
    },
    {
      step: '04',
      title: 'Editing',
      detail: 'Tight social-feed assembly, sound design, safe-zone captions, and clean exports across 9:16, 4:5, 1:1, and 16:9.',
    },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(path);
  };

  return (
    <div className="pt-24 sm:pt-28 bg-[#090A0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Breadcrumbs items={seo.breadcrumbs} />

        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
            Creator &amp; Strategist Profile
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#F5F5F0] tracking-tight leading-[1.08]">
            About Ismail Sarder — AI UGC Video Ads Creator
          </h1>
          <p className="text-sm sm:text-base text-[#A0A89F] leading-relaxed">
            Partnering directly with direct-to-consumer e-commerce brands and marketing agencies across the United States, United Kingdom, United Arab Emirates, Canada, Australia, and Europe to produce conversion-focused AI UGC and CGI video creatives.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="/portfolio"
              onClick={(e) => handleLinkClick(e, '/portfolio')}
              className="px-5 py-3 text-xs font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md inline-flex items-center gap-2"
            >
              <span>View Video Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="px-5 py-3 text-xs font-bold font-heading uppercase tracking-wider text-[#F5F5F0] hover:text-[#C7F36B] bg-[#171C19] border border-[#2A332B] hover:border-[#C7F36B]/50 rounded-md inline-flex items-center gap-2 transition-colors"
            >
              <span>Pricing &amp; Project Brief</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Factual Studio Clarity Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Who I am */}
          <section className="lg:col-span-6 p-6 rounded-xl bg-[#171C19] border border-[#2A332B] space-y-3">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
              Profile
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#F5F5F0]">
              Who I am
            </h2>
            <p className="text-sm text-[#A0A89F] leading-relaxed">
              I am Ismail Sarder, a freelance AI UGC and CGI video ads creator based in Bangladesh, working remotely with e-commerce, beauty, fashion, and tech brands worldwide. Every portfolio piece currently showcased on this site is a studio Concept Project produced to demonstrate creative direction and execution.
            </p>
          </section>

          {/* What I don't do */}
          <section className="lg:col-span-6 p-6 rounded-xl bg-[#171C19] border border-[#2A332B] space-y-3">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
              Scope Boundaries
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#F5F5F0]">
              What I don&apos;t do
            </h2>
            <ul className="space-y-2.5 text-sm text-[#A0A89F]">
              <li className="flex items-start gap-2.5">
                <Ban className="w-4 h-4 text-[#C7F36B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#F5F5F0]">No ad account management:</strong> I focus solely on delivering video creatives and do not run Meta, TikTok, or Google media buying campaigns.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Ban className="w-4 h-4 text-[#C7F36B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#F5F5F0]">No guaranteed ad performance:</strong> Paid campaign outcomes depend on product offer, store conversion rate, pricing, and media targeting rather than creative alone.
                </span>
              </li>
            </ul>
          </section>

          {/* My workflow */}
          <section className="lg:col-span-8 p-6 rounded-xl bg-[#171C19] border border-[#2A332B] space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
                Production Pipeline
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#F5F5F0]">
                My workflow
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {workflowStages.map((stage) => (
                <div
                  key={stage.step}
                  className="p-4 rounded-lg bg-[#111514] border border-[#2A332B] space-y-1.5"
                >
                  <span className="text-[11px] font-mono text-[#C7F36B] font-semibold">
                    {stage.step}
                  </span>
                  <h3 className="text-sm font-bold font-heading text-[#F5F5F0]">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-[#A0A89F] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Find me elsewhere */}
          <section className="lg:col-span-4 p-6 rounded-xl bg-[#171C19] border border-[#2A332B] flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block">
                Verified Profiles
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#F5F5F0]">
                Find me elsewhere
              </h2>
              <p className="text-xs text-[#A0A89F] leading-relaxed">
                Official external links verified in this studio&apos;s structured profile directory:
              </p>
            </div>

            <div className="space-y-2.5">
              {externalProfiles.map((url) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-[#111514] border border-[#2A332B] hover:border-[#C7F36B]/50 text-xs font-mono text-[#F5F5F0] hover:text-[#C7F36B] transition-colors flex items-center justify-between gap-2"
                >
                  <span className="truncate">{formatProfileLabel(url)}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#C7F36B]" />
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>

      <About onOpenInquiry={onOpenInquiry} />
      <WhyWorkWithMe />
      <WhatClientsReceive onOpenInquiry={onOpenInquiry} />
    </div>
  );
};

