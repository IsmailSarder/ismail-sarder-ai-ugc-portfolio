import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Video,
  Box,
  UserCheck,
  ShoppingBag,
  Share2,
  Check,
  Mic,
  Layers,
  Play,
} from 'lucide-react';
import { useTilt3D } from '../lib/studioTheme.ts';
import { navigateToPath } from '../lib/seo.ts';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

type VisualKind = 'ugc' | 'cgi' | 'spokesperson' | 'ecommerce' | 'social';

interface ServiceItem {
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  platforms: string;
  ctaLabel: string;
  guidePath: string;
  colSpanClass: string;
  accentGradient: string;
  visualKind: VisualKind;
  icon: React.ComponentType<{ className?: string }>;
}

/**
 * Unique interactive 3D-layered spatial stage for each of the 5 services.
 * Layers separate along Z inside a `preserve-3d` card when hovered on desktop.
 */
const ServiceVisualStage: React.FC<{ kind: VisualKind; isHovered: boolean }> = ({
  kind,
  isHovered,
}) => {
  if (kind === 'ugc') {
    return (
      <div
        aria-hidden="true"
        className="relative h-36 sm:h-40 rounded-xl bg-[#06070E] border border-white/10 overflow-hidden mb-6 flex items-center justify-center p-4"
        style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
      >
        <div className="absolute -left-8 -top-8 w-36 h-36 rounded-full bg-[#8B5CF6]/20 blur-2xl pointer-events-none" />
        <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-[#38BDF8]/20 blur-2xl pointer-events-none" />

        {/* Staggered 9:16 Vertical Creator Frame */}
        <div className="relative z-10 flex items-center gap-4 sm:gap-5 w-full max-w-sm justify-center">
          <div
            className="w-16 h-26 rounded-xl bg-gradient-to-b from-[#15182B] to-[#0A0B15] border border-white/15 p-1.5 flex flex-col justify-between shadow-2xl transition-transform duration-300"
            style={{
              transform: isHovered
                ? 'translateZ(26px) rotateY(-8deg) rotateX(4deg)'
                : 'translateZ(14px) rotateY(-4deg)',
            }}
          >
            <div className="flex items-center justify-between text-[8px] font-mono text-[#38BDF8]">
              <span>9:16</span>
              <span>0:24</span>
            </div>
            <div className="w-7 h-7 rounded-full mx-auto bg-gradient-to-br from-[#8B5CF6] to-[#38BDF8] flex items-center justify-center text-white shadow-md">
              <Play className="w-3 h-3 ml-0.5 fill-current" />
            </div>
            <div className="space-y-1">
              <div className="h-1 w-full rounded bg-white/20" />
              <div className="h-1 w-3/4 rounded bg-[#38BDF8]/60" />
            </div>
          </div>

          {/* Floating Hook Timeline & Audio Bars */}
          <div
            className="flex-1 max-w-[190px] space-y-2.5 transition-transform duration-300"
            style={{
              transform: isHovered ? 'translateZ(34px) translateX(4px)' : 'translateZ(18px)',
            }}
          >
            <div className="text-[10px] font-mono text-[#94A3B8] flex items-center justify-between border-b border-white/10 pb-1.5">
              <span>0–3s Pattern Hook</span>
              <span className="text-[#38BDF8] font-semibold">Active Cut</span>
            </div>
            <div className="flex items-end gap-1 h-6">
              {[38, 72, 54, 92, 66, 84, 48, 76, 58, 88, 62, 44].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-[#8B5CF6] to-[#38BDF8] transition-transform duration-300 origin-bottom"
                  style={{
                    height: `${h}%`,
                    transform: isHovered ? `scaleY(${i % 2 === 0 ? 1.15 : 0.85})` : 'scaleY(1)',
                  }}
                />
              ))}
            </div>
            <div className="text-[10px] font-mono text-[#E2E8F0] truncate">
              Burned-In Captions · Native Pacing
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'cgi') {
    return (
      <div
        aria-hidden="true"
        className="relative h-36 sm:h-40 rounded-xl bg-[#06070E] border border-white/10 overflow-hidden mb-6 flex items-center justify-center p-4"
        style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.16),transparent_65%)] pointer-events-none" />

        {/* Isometric Studio Rig Rings + Floating Monolith Cube */}
        <div className="relative z-10 flex items-center gap-6 w-full max-w-sm justify-center">
          <div
            className="relative w-24 h-24 flex items-center justify-center transition-transform duration-500"
            style={{
              transform: isHovered
                ? 'translateZ(34px) rotateX(14deg) rotateY(16deg) scale(1.06)'
                : 'translateZ(18px) rotateX(8deg) rotateY(-6deg)',
            }}
          >
            {/* Outer Orbital Lighting Ring */}
            <div className="absolute inset-1 rounded-full border border-[#8B5CF6]/60 rotate-12" />
            <div className="absolute inset-3 rounded-full border border-[#38BDF8]/70 -rotate-12" />
            {/* Central Anodized Prism Core */}
            <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#8B5CF6] via-[#6366F1] to-[#38BDF8] rotate-45 shadow-[0_0_28px_rgba(56,189,248,0.45)] flex items-center justify-center border border-white/25">
              <div className="w-4 h-4 rounded-sm border border-white/60 -rotate-45" />
            </div>
          </div>

          <div
            className="flex-1 max-w-[180px] space-y-2 transition-transform duration-300"
            style={{
              transform: isHovered ? 'translateZ(26px)' : 'translateZ(12px)',
            }}
          >
            <div className="text-[10px] font-mono text-[#C084FC] border-b border-white/10 pb-1">
              Studio Key + Rim Rig
            </div>
            <div className="text-[11px] font-mono text-[#E2E8F0] leading-snug">
              3D Sculpted Lighting
            </div>
            <div className="text-[10px] font-mono text-[#94A3B8]">
              16:9 Cinema · 9:16 Reels
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'spokesperson') {
    return (
      <div
        aria-hidden="true"
        className="relative h-32 rounded-xl bg-[#06070E] border border-white/10 overflow-hidden mb-5 flex items-center justify-between px-4"
        style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
      >
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-[#8B5CF6]/20 blur-2xl pointer-events-none" />

        {/* Concentric Acoustic Halo Presenter Mark */}
        <div
          className="relative w-16 h-16 shrink-0 flex items-center justify-center transition-transform duration-300"
          style={{
            transform: isHovered ? 'translateZ(30px) scale(1.06)' : 'translateZ(16px)',
          }}
        >
          <div className="absolute inset-0 rounded-full border border-[#8B5CF6]/45" />
          <div className="absolute inset-2 rounded-full border border-[#38BDF8]/65" />
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#38BDF8] flex items-center justify-center text-white shadow-lg">
            <Mic className="w-4 h-4" />
          </div>
        </div>

        {/* Regional Voice Spectrum */}
        <div
          className="flex-1 pl-4 space-y-2 transition-transform duration-300"
          style={{ transform: isHovered ? 'translateZ(22px)' : 'translateZ(12px)' }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
            <span>Direct Presenter</span>
            <span className="text-[#38BDF8]">Lip-Sync</span>
          </div>
          <div className="flex items-center gap-1 h-4">
            {[30, 55, 85, 65, 95, 70, 50, 80, 40].map((w, i) => (
              <span
                key={i}
                className="flex-1 rounded-full bg-gradient-to-t from-[#C084FC] to-[#38BDF8]"
                style={{ height: `${w}%` }}
              />
            ))}
          </div>
          <div className="text-[10px] font-mono text-[#E2E8F0]">
            US · UK · UAE · CA · EU
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'ecommerce') {
    return (
      <div
        aria-hidden="true"
        className="relative h-32 rounded-xl bg-[#06070E] border border-white/10 overflow-hidden mb-5 flex items-center justify-between px-4"
        style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
      >
        <div className="absolute -left-6 -bottom-6 w-28 h-28 rounded-full bg-[#38BDF8]/15 blur-2xl pointer-events-none" />

        {/* Dual Depth Product Spec Cards */}
        <div
          className="relative w-20 h-20 shrink-0 transition-transform duration-300"
          style={{
            transform: isHovered ? 'translateZ(30px) rotateY(8deg)' : 'translateZ(14px)',
          }}
        >
          <div className="absolute left-0 top-1 w-14 h-16 rounded-lg bg-[#141729] border border-[#8B5CF6]/50 p-1.5 shadow-xl">
            <div className="h-7 rounded bg-gradient-to-br from-[#8B5CF6]/40 to-[#38BDF8]/30 mb-1.5" />
            <div className="h-1 w-8 rounded bg-white/30" />
          </div>
          <div
            className="absolute right-0 bottom-0 w-13 h-14 rounded-lg bg-[#0D1020] border border-[#38BDF8]/70 p-1.5 shadow-2xl flex flex-col justify-between transition-transform duration-300"
            style={{ transform: isHovered ? 'translateZ(16px) translate(3px, -2px)' : 'none' }}
          >
            <span className="text-[8px] font-mono text-[#38BDF8] font-bold">4:5</span>
            <div className="space-y-1">
              <div className="h-1 w-full rounded bg-white/40" />
              <div className="h-1 w-2/3 rounded bg-[#C084FC]/70" />
            </div>
          </div>
        </div>

        <div
          className="flex-1 pl-3 space-y-1.5 transition-transform duration-300"
          style={{ transform: isHovered ? 'translateZ(22px)' : 'translateZ(12px)' }}
        >
          <div className="text-[10px] font-mono text-[#38BDF8]">
            PDP &amp; Paid Funnel
          </div>
          <div className="text-[11px] font-mono text-[#F8FAFC] leading-snug">
            Texture · Benefit · Proof
          </div>
          <div className="text-[10px] font-mono text-[#94A3B8]">
            Shopify &amp; DTC Ready
          </div>
        </div>
      </div>
    );
  }

  // 'social' — Multi-platform vertical ad fan stack
  return (
    <div
      aria-hidden="true"
      className="relative h-32 rounded-xl bg-[#06070E] border border-white/10 overflow-hidden mb-5 flex items-center justify-between px-4"
      style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
    >
      <div className="absolute right-4 bottom-0 w-28 h-28 rounded-full bg-[#38BDF8]/15 blur-2xl pointer-events-none" />

      {/* Three Fanned Vertical Hook Slates */}
      <div
        className="relative w-22 h-20 shrink-0 flex items-center justify-center transition-transform duration-300"
        style={{ transform: isHovered ? 'translateZ(30px)' : 'translateZ(16px)' }}
      >
        <div
          className="absolute w-10 h-16 rounded-md bg-[#121528] border border-white/15 transition-transform duration-300"
          style={{
            transform: isHovered ? 'translateX(-14px) rotate(-12deg)' : 'translateX(-8px) rotate(-6deg)',
          }}
        />
        <div
          className="absolute w-10 h-16 rounded-md bg-[#161A33] border border-[#8B5CF6]/60 transition-transform duration-300"
          style={{
            transform: isHovered ? 'translateX(14px) rotate(12deg)' : 'translateX(8px) rotate(6deg)',
          }}
        />
        <div className="relative z-10 w-11 h-17 rounded-md bg-gradient-to-b from-[#1B1F3A] to-[#0B0C16] border border-[#38BDF8]/80 p-1 flex flex-col justify-between shadow-xl">
          <span className="text-[7px] font-mono text-[#38BDF8]">HOOK</span>
          <Layers className="w-3.5 h-3.5 text-[#C084FC] mx-auto" />
          <span className="h-1 w-full rounded bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
        </div>
      </div>

      <div
        className="flex-1 pl-3 space-y-1.5 transition-transform duration-300"
        style={{ transform: isHovered ? 'translateZ(22px)' : 'translateZ(12px)' }}
      >
        <div className="text-[10px] font-mono text-[#C084FC]">
          Split-Test Variations
        </div>
        <div className="text-[11px] font-mono text-[#F8FAFC] leading-snug">
          TikTok · Reels · Meta
        </div>
        <div className="text-[10px] font-mono text-[#94A3B8]">
          9:16 · 4:5 · 1:1 Cutdowns
        </div>
      </div>
    </div>
  );
};

const ServiceGlassCard: React.FC<{
  service: ServiceItem;
  idx: number;
  onSelectService: (serviceName: string) => void;
}> = ({ service, idx, onSelectService }) => {
  const Icon = service.icon;
  const { ref, isHovered, glare, tiltStyle, handlers } = useTilt3D(7, 1.015);

  const handleGuideNav = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(service.guidePath);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={`perspective-1000 h-full ${service.colSpanClass}`}
    >
      <div
        ref={ref}
        {...handlers}
        style={tiltStyle}
        className={`relative h-full bg-[#0B0C16]/75 backdrop-blur-xl border rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 group overflow-hidden ${
          isHovered
            ? 'border-[#38BDF8]/70 shadow-[0_26px_60px_-15px_rgba(0,0,0,0.92),0_0_38px_-8px_rgba(139,92,246,0.34)]'
            : 'border-white/10 shadow-[0_14px_38px_-12px_rgba(0,0,0,0.85)]'
        }`}
      >
        {/* Dynamic Cursor Glare */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-screen"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle 300px at ${glare.x}% ${glare.y}%, rgba(56, 189, 248, 0.2), rgba(139, 92, 246, 0.14) 40%, transparent 72%)`,
          }}
        />

        {/* Top Luminous Edge */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${service.accentGradient} opacity-65 group-hover:opacity-100 transition-opacity`}
        />

        <div className="relative z-10" style={{ transformStyle: 'preserve-3d' }}>
          {/* Quiet Index + Icon Header */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <span className="text-[#38BDF8] font-bold">{service.index}</span>
              <span aria-hidden="true" className="text-white/25">/</span>
              <span className="text-[#C084FC] uppercase tracking-wider truncate">
                {service.tagline}
              </span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-[#38BDF8] group-hover:bg-gradient-to-br group-hover:from-[#8B5CF6] group-hover:to-[#38BDF8] group-hover:text-white group-hover:border-transparent transition-all duration-300 shrink-0">
              <Icon className="w-4 h-4" />
            </div>
          </div>

          {/* Unique 3D Spatial Visual Preview */}
          <ServiceVisualStage kind={service.visualKind} isHovered={isHovered} />

          {/* Service Title & Description */}
          <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors mb-2.5 tracking-tight [text-wrap:balance]">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-5">
            {service.description}
          </p>

          {/* Clean Deliverables */}
          <div className="space-y-2 pt-4 border-t border-white/10 mb-6">
            {service.deliverables.map((item) => (
              <div key={item} className="text-xs text-[#E2E8F0] flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Metadata & Primary CTA */}
        <div className="relative z-10 pt-4 border-t border-white/10 space-y-3.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#94A3B8]">
            <span className="truncate">{service.platforms}</span>
            <a
              href={service.guidePath}
              onClick={handleGuideNav}
              className="text-[#38BDF8] hover:text-[#C084FC] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4"
            >
              View Examples
            </a>
          </div>

          <button
            type="button"
            onClick={() => onSelectService(service.title)}
            className="w-full py-3 px-5 text-xs font-bold font-heading uppercase tracking-wider text-white bg-white/[0.06] hover:bg-gradient-to-r hover:from-[#8B5CF6] hover:to-[#38BDF8] border border-white/15 hover:border-transparent active:scale-[0.99] rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] whitespace-nowrap shadow-sm group-hover:shadow-[#8B5CF6]/20"
          >
            <span>{service.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const studioServices: ServiceItem[] = [
    {
      index: '01',
      title: 'AI UGC Video Ads',
      tagline: 'Creator-Style Direct Response',
      description:
        'Scroll-stopping vertical UGC video ads featuring realistic AI creators, natural speech pacing, product demonstrations, and multiple testable hooks for paid social.',
      deliverables: [
        '9:16 vertical ad master + hook variations',
        'Direct-response script & AI voiceover mix',
        'Dynamic safe-zone captions & clean export',
      ],
      platforms: 'TikTok · Instagram Reels · Meta Ads',
      ctaLabel: 'Book AI UGC Ads',
      guidePath: '/ai-ugc-video-ads',
      colSpanClass: 'md:col-span-3',
      accentGradient: 'from-[#8B5CF6] to-[#38BDF8]',
      visualKind: 'ugc',
      icon: Video,
    },
    {
      index: '02',
      title: 'CGI Product Commercials',
      tagline: 'Photorealistic 3D Cinema',
      description:
        'High-impact 3D CGI product commercials crafted with dark-studio reflections, macro packaging details, and kinetic camera choreography for hero launches.',
      deliverables: [
        'Sculpted 3D product staging & studio lighting',
        '16:9 widescreen master + 9:16 Reel cutdown',
        'Bespoke sound effects, music & end-card',
      ],
      platforms: 'Hero Launches · YouTube · Paid Social',
      ctaLabel: 'Commission CGI Commercial',
      guidePath: '/cgi-product-ads',
      colSpanClass: 'md:col-span-3',
      accentGradient: 'from-[#38BDF8] to-[#8B5CF6]',
      visualKind: 'cgi',
      icon: Box,
    },
    {
      index: '03',
      title: 'AI Spokesperson Videos',
      tagline: 'Direct-to-Camera Presenters',
      description:
        'Articulate AI brand presenters calibrated with natural phrasing and international English accents tailored for US, UK, UAE, Canadian, and EU buyers.',
      deliverables: [
        'Tailored presenter persona & clean framing',
        'Natural voice pacing & lip-sync precision',
        'B-roll overlays & landing page cutdowns',
      ],
      platforms: 'Meta Ads · YouTube · SaaS Explainers',
      ctaLabel: 'Book AI Spokesperson',
      guidePath: '/ai-spokesperson-videos',
      colSpanClass: 'md:col-span-2',
      accentGradient: 'from-[#C084FC] to-[#38BDF8]',
      visualKind: 'spokesperson',
      icon: UserCheck,
    },
    {
      index: '04',
      title: 'E-commerce Video Ads',
      tagline: 'DTC Store & Product Demos',
      description:
        'Product-first video ads demonstrating texture, unboxing ergonomics, key benefits, and everyday utility to convert cold traffic on Shopify and DTC stores.',
      deliverables: [
        'Feature walkthrough & texture close-ups',
        'Problem-solution conversion narrative',
        'Multi-ratio 9:16, 4:5 & 1:1 store exports',
      ],
      platforms: 'Shopify PDP · Meta Feed · TikTok Shop',
      ctaLabel: 'Order E-commerce Ads',
      guidePath: '/portfolio',
      colSpanClass: 'md:col-span-2',
      accentGradient: 'from-[#38BDF8] to-[#6366F1]',
      visualKind: 'ecommerce',
      icon: ShoppingBag,
    },
    {
      index: '05',
      title: 'Social Media Advertising',
      tagline: 'Multi-Angle Creative Scaling',
      description:
        'Platform-native ad creative batches engineered for Meta, TikTok, and YouTube Shorts with rapid hook variations, safe-zone typography, and perpetual rights.',
      deliverables: [
        '3-second pattern-interrupt opening hooks',
        'Cross-platform 9:16, 4:5 & 1:1 adaptation',
        'Commercial ad usage rights across channels',
      ],
      platforms: 'TikTok · Meta · Reels · Shorts',
      ctaLabel: 'Launch Social Ad Batch',
      guidePath: '/ai-commercial-videos',
      colSpanClass: 'md:col-span-2',
      accentGradient: 'from-[#8B5CF6] to-[#0EA5E9]',
      visualKind: 'social',
      icon: Share2,
    },
  ];

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-[#050508] border-t border-white/[0.08] relative overflow-hidden"
    >
      {/* Ambient Purple & Electric Blue Volumetric Glow */}
      <div
        aria-hidden="true"
        className="absolute top-20 -left-24 w-[460px] h-[360px] bg-[#8B5CF6]/[0.09] blur-[150px] pointer-events-none rounded-full"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 -right-24 w-[460px] h-[360px] bg-[#38BDF8]/[0.08] blur-[150px] pointer-events-none rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold tracking-wider text-[#38BDF8] uppercase block mb-2.5">
              Interactive 3D Studio Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-heading text-[#F8FAFC] tracking-[-0.02em] leading-tight [text-wrap:balance]">
              Five Video Ad Disciplines Engineered to Scale Global Brands.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#94A3B8] max-w-md leading-relaxed">
            Built for e-commerce brands across the USA, UK, UAE, Canada, Australia, and Europe—combining AI creators, 3D CGI commercials, and platform-native paid social strategy with 1–8 day delivery.
          </p>
        </motion.div>

        {/* Asymmetric 6-Column Interactive Bento Grid (Row 1: 3+3, Row 2: 2+2+2) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 lg:gap-7">
          {studioServices.map((service, idx) => (
            <ServiceGlassCard
              key={service.title}
              service={service}
              idx={idx}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
