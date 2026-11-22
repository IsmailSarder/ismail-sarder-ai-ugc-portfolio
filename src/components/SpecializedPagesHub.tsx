import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { navigateToPath } from '../lib/seo.ts';
import { useTilt3D } from '../lib/studioTheme.ts';

const SPECIALIZED_LINKS = [
  {
    path: '/ai-ugc-video-ads',
    title: 'AI UGC Video Ads',
    subtitle: 'TikTok, Reels & Meta Ads',
    description: 'Native creator-style vertical video ads with scroll-stopping hooks and fast turnaround.',
  },
  {
    path: '/ai-spokesperson-videos',
    title: 'AI Spokesperson Videos',
    subtitle: 'Direct-to-Camera Presenters',
    description: 'Articulate AI brand presenters with tailored regional English accents for DTC and SaaS.',
  },
  {
    path: '/cgi-product-ads',
    title: 'CGI Product Ads',
    subtitle: '3D Product Commercials',
    description: 'Studio-lit 3D CGI product launches crafted for luxury packaging, footwear, and hardware.',
  },
  {
    path: '/ai-commercial-videos',
    title: 'AI Commercial Videos',
    subtitle: 'Multi-Scene Brand Films',
    description: 'Full-story commercials blending AI talent, B-roll, and CGI polish across 16:9 and 9:16.',
  },
  {
    path: '/beauty-video-ads',
    title: 'Beauty Video Ads',
    subtitle: 'Skincare & Cosmetics',
    description: 'Sensory serum textures, morning routines, and fragrance spots built for beauty brands.',
  },
  {
    path: '/fashion-video-ads',
    title: 'Fashion Video Ads',
    subtitle: 'Apparel & Footwear',
    description: 'Fit-check lookbooks, capsule styling reels, and dynamic sneaker launch commercials.',
  },
  {
    path: '/portfolio',
    title: 'Full Case Study Portfolio',
    subtitle: 'Watch Video Examples',
    description: 'Inspect published AI UGC ads, product demos, and CGI commercials with full breakdowns.',
  },
  {
    path: '/about',
    title: 'About Ismail Sarder',
    subtitle: 'Creative Methodology',
    description: 'Learn how creative strategy, scripting, and production come together for global brands.',
  },
  {
    path: '/contact',
    title: 'Project Brief & Pricing',
    subtitle: 'Start a Campaign',
    description: 'Submit your product link, select a starter or custom package, and get a quote fast.',
  },
];

const SpecializedHubCard: React.FC<{
  item: (typeof SPECIALIZED_LINKS)[number];
  idx: number;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, path: string) => void;
}> = ({ item, idx, onNavigate }) => {
  const { ref, isHovered, glare, tiltStyle, handlers } = useTilt3D(5, 1.015);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
      className="perspective-1000 h-full"
    >
      <div
        ref={ref}
        {...handlers}
        style={tiltStyle}
        className={`relative h-full rounded-2xl bg-[#0B0C16]/75 backdrop-blur-xl border overflow-hidden transition-colors duration-200 ${
          isHovered
            ? 'border-[#38BDF8]/70 shadow-[0_18px_45px_-12px_rgba(0,0,0,0.9),0_0_24px_-6px_rgba(56,189,248,0.28)]'
            : 'border-white/10'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-screen"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle 240px at ${glare.x}% ${glare.y}%, rgba(56, 189, 248, 0.16), rgba(139, 92, 246, 0.1) 42%, transparent 72%)`,
          }}
        />
        <a
          href={item.path}
          onClick={(e) => onNavigate(e, item.path)}
          className="group p-5 rounded-2xl flex flex-col justify-between h-full relative z-10"
        >
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] block mb-1.5">
              {item.subtitle}
            </span>
            <h3 className="text-base font-bold font-heading text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors flex items-center justify-between gap-2 mb-2">
              <span>{item.title}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-[#94A3B8] group-hover:text-[#38BDF8] transition-colors" />
            </h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {item.description}
            </p>
          </div>
        </a>
      </div>
    </motion.div>
  );
};

export const SpecializedPagesHub: React.FC = () => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(path);
  };

  return (
    <section
      aria-labelledby="specialized-solutions-heading"
      className="py-16 sm:py-22 bg-[#07080F] border-t border-b border-white/[0.08] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 w-[480px] h-[280px] bg-[#38BDF8]/[0.05] blur-[140px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-[#C084FC] uppercase mb-2.5">
              <Compass className="w-3.5 h-3.5" />
              <span>Dedicated Service &amp; Industry Pages</span>
            </div>
            <h2
              id="specialized-solutions-heading"
              className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F8FAFC] tracking-[-0.02em]"
            >
              EXPLORE SPECIALIZED VIDEO AD SOLUTIONS.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#94A3B8] max-w-md leading-relaxed">
            Dedicated guides and curated video examples for brands in the USA, UK, UAE, Canada, Australia, and Europe.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SPECIALIZED_LINKS.map((item, idx) => (
            <SpecializedHubCard
              key={item.path}
              item={item}
              idx={idx}
              onNavigate={handleNav}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
