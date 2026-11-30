import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { Pricing } from '../components/Pricing.tsx';
import { Contact, ContactRef } from '../components/Contact.tsx';
import { ROUTE_SEO_CONFIG, navigateToPath } from '../lib/seo.ts';

interface ContactPageProps {
  contactRef: React.RefObject<ContactRef | null>;
  initialService?: string;
  onSelectPackage: (
    packageName: string,
    isNegotiation?: boolean,
    serviceName?: string
  ) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  contactRef,
  initialService,
  onSelectPackage,
}) => {
  const seo = ROUTE_SEO_CONFIG['/contact'];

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
            Introductory Pricing &amp; Project Brief
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#F5F5F0] tracking-tight leading-[1.08]">
            Hire Ismail Sarder for AI UGC, CGI &amp; Commercial Video Ads
          </h1>
          <p className="text-sm sm:text-base text-[#A0A89F] leading-relaxed">
            Explore introductory launch rates for the first 3–5 clients starting at $25 for AI UGC Video Ads, $45 for AI CGI Product Ads, and $79 for AI Commercial Videos—or request a custom negotiated quote below.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-mono">
            <a
              href="/portfolio"
              onClick={(e) => handleLinkClick(e, '/portfolio')}
              className="text-[#C7F36B] hover:underline underline-offset-4 inline-flex items-center gap-1"
            >
              <span>Review Video Examples</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, '/about')}
              className="text-[#A0A89F] hover:text-[#C7F36B] transition-colors inline-flex items-center gap-1"
            >
              <span>About Ismail Sarder</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <Pricing onSelectPackage={onSelectPackage} />
      <Contact ref={contactRef} initialService={initialService} />
    </div>
  );
};
