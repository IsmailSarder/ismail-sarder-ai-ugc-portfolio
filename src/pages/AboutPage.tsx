import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { About } from '../components/About.tsx';
import { WhyWorkWithMe } from '../components/WhyWorkWithMe.tsx';
import { WhatClientsReceive } from '../components/WhatClientsReceive.tsx';
import { ROUTE_SEO_CONFIG, navigateToPath } from '../lib/seo.ts';

interface AboutPageProps {
  onOpenInquiry: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenInquiry }) => {
  const seo = ROUTE_SEO_CONFIG['/about'];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(path);
  };

  return (
    <div className="pt-24 sm:pt-28 bg-[#090A0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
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
      </div>

      <About onOpenInquiry={onOpenInquiry} />
      <WhyWorkWithMe />
      <WhatClientsReceive onOpenInquiry={onOpenInquiry} />
    </div>
  );
};
