import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Video,
  Box,
  UserCheck,
  Check,
  Mic,
  Play,
  Clock,
} from 'lucide-react';
import { useTilt3D } from '../lib/studioTheme.ts';
import { navigateToPath } from '../lib/seo.ts';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

type VisualKind = 'ugc' | 'cgi' | 'spokesperson';

interface ServiceItem {
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  platforms: string;
  deliveryNote: string;
  ctaLabel: string;
  guidePath: string;
  accentGradient: string;
  visualKind: VisualKind;
  icon: React.ComponentType<{ className?: string }>;
}

/**
 * Unique interactive 3D-layered spatial stage for each of the 3 core services.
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
        className="relative h-40 rounded-xl bg-[#06070E] border border-white/10 overflow-hidden mb-6 flex items-center justify-center p-4"
        style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
      >
        <div className="absolute -left-8 -top-8 w-36 h-36 rounded-full bg-[#8B5CF6]/20 blur-2xl pointer-events-none" />
        <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-[#38BDF8]/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-4 w-full max-w-xs justify-center">
          <div
            className="w-16 h-28 rounded-xl bg-gradient-to-b from-[#15182B] to-[#0A0B15] border border-white/15 p-1.5 flex flex-col justify-between shadow-2xl transition-transform duration-300"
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

          <div
            className="flex-1 space-y-2.5 transition-transform duration-300"
            style={{
              transform: isHovered ? 'translateZ(34px) translateX(4px)' : 'translateZ(18px)',
            }}
          >
            <div className="text-[10px] font-mono text-[#94A3B8] flex items-center justify-between border-b border-white/10 pb-1.5">
              <span>0–3s Pattern Hook</span>
              <span className="text-[#38BDF8] font-semibold">Active Cut</span>
            </div>
            <div className="flex items-end gap-1 h-6">
              {[38, 72, 54, 92, 66, 84, 48, 76, 58, 88].map((h, i) => (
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
              Captions · Product Demo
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
        className="relative h-40 rounded-xl bg-[#06070E] border border-white/10 overflow-hidden mb-6 flex items-center justify-center p-4"
        style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.16),transparent_65%)] pointer-events-none" />

        <div className="relative z-10 flex items-center gap-5 w-full max-w-xs justify-center">
          <div
            className="relative w-24 h-24 shrink-0 flex items-center justify-center transition-transform duration-500"
            style={{
              transform: isHovered
                ? 'translateZ(34px) rotateX(14deg) rotateY(16deg) scale(1.06)'
                : 'translateZ(18px) rotateX(8deg) rotateY(-6deg)',
            }}
          >
            <div className="absolute inset-1 rounded-full border border-[#8B5CF6]/60 rotate-12" />
            <div className="absolute inset-3 rounded-full border border-[#38BDF8]/70 -rotate-12" />
            <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#8B5CF6] via-[#6366F1] to-[#38BDF8] rotate-45 shadow-[0_0_28px_rgba(56,189,248,0.45)] flex items-center justify-center border border-white/25">
              <div className="w-4 h-4 rounded-sm border border-white/60 -rotate-45" />
            </div>
          </div>

          <div
            className="flex-1 space-y-2 transition-transform duration-300"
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

  return (
    <div
      aria-hidden="true"
      className="relative h-40 rounded-xl bg-[#06070E] border border-white/10 overflow-hidden mb-6 flex items-center justify-center p-4"
      style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
    >
      <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-[#8B5CF6]/20 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex items-center gap-4 w-full max-w-xs justify-center">
        <div
          className="relative w-20 h-20 shrink-0 flex items-center justify-center transition-transform duration-300"
          style={{
            transform: isHovered ? 'translateZ(30px) scale(1.06)' : 'translateZ(16px)',
          }}
        >
          <div className="absolute inset-0 rounded-full border border-[#8B5CF6]/45" />
          <div className="absolute inset-2.5 rounded-full border border-[#38BDF8]/65" />
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#38BDF8] flex items-center justify-center text-white shadow-lg">
            <Mic className="w-4 h-4" />
          </div>
        </div>

        <div
          className="flex-1 space-y-2 transition-transform duration-300"
          style={{ transform: isHovered ? 'translateZ(22px)' : 'translateZ(12px)' }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] border-b border-white/10 pb-1">
            <span>Direct Presenter</span>
            <span className="text-[#38BDF8]">Lip-Sync</span>
          </div>
          <div className="flex items-center gap-1 h-5">
            {[30, 55, 85, 65, 95, 70, 50, 80, 40].map((w, i) => (
              <span
                key={i}
                className="flex-1 rounded-full bg-gradient-to-t from-[#C084FC] to-[#38BDF8]"
                style={{ height: `${w}%` }}
              />
            ))}
          </div>
          <div className="text-[10px] font-mono text-[#E2E8F0]">
            USA · UK · CA · AU · EU
          </div>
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
      transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="perspective-1000 h-full"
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
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-screen"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle 300px at ${glare.x}% ${glare.y}%, rgba(56, 189, 248, 0.2), rgba(139, 92, 246, 0.14) 40%, transparent 72%)`,
          }}
        />

        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${service.accentGradient} opacity-65 group-hover:opacity-100 transition-opacity`}
        />

        <div className="relative z-10" style={{ transformStyle: 'preserve-3d' }}>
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

          <ServiceVisualStage kind={service.visualKind} isHovered={isHovered} />

          <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors mb-2.5 tracking-tight [text-wrap:balance]">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-5">
            {service.description}
          </p>

          <div className="space-y-2 pt-4 border-t border-white/10 mb-5">
            {service.deliverables.map((item) => (
              <div key={item} className="text-xs text-[#E2E8F0] flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 pt-4 border-t border-white/10 space-y-3.5">
          <div className="flex items-center gap-2 text-[11px] font-mono text-[#38BDF8]">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{service.deliveryNote}</span>
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#94A3B8]">
            <span className="truncate">{service.platforms}</span>
            <a
              href={service.guidePath}
              onClick={handleGuideNav}
              className="text-[#38BDF8] hover:text-[#C084FC] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4"
            >
              Service Guide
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
      tagline: 'Creator-Style Vertical Creatives',
      description:
        'Authentic AI creator video ads featuring natural speech delivery, product demonstrations, and multiple testable opening hooks formatted for your TikTok, Reels, and Meta campaigns.',
      deliverables: [
        '9:16 vertical ad master + 4:5 / 1:1 cuts',
        'Direct-response script & AI voiceover mix',
        'Dynamic safe-zone captions & clean export',
      ],
      platforms: 'TikTok · Instagram Reels · Meta',
      deliveryNote: 'First Delivery Within 24–48 Hours',
      ctaLabel: 'Book AI UGC Ads',
      guidePath: '/ai-ugc-video-ads',
      accentGradient: 'from-[#8B5CF6] to-[#38BDF8]',
      visualKind: 'ugc',
      icon: Video,
    },
    {
      index: '02',
      title: 'CGI Product Ads',
      tagline: 'Photorealistic 3D Cinema',
      description:
        'High-impact 3D CGI product commercials crafted with dark-studio reflections, macro packaging reveals, and kinetic camera choreography for flagship store launches and product videos.',
      deliverables: [
        'Sculpted 3D product staging & lighting',
        '16:9 widescreen hero + 9:16 Reel cutdown',
        'Custom sound design, music & end-card',
      ],
      platforms: 'Shopify Hero · YouTube · Reels',
      deliveryNote: 'First Delivery Within 24–48 Hours',
      ctaLabel: 'Commission CGI Ads',
      guidePath: '/cgi-product-ads',
      accentGradient: 'from-[#38BDF8] to-[#8B5CF6]',
      visualKind: 'cgi',
      icon: Box,
    },
    {
      index: '03',
      title: 'AI Spokesperson Videos',
      tagline: 'Direct-to-Camera Presenters',
      description:
        'Articulate AI brand presenters calibrated with natural phrasing and localized English accents tailored for buyers across the USA, UK, Canada, Australia, UAE, and Europe.',
      deliverables: [
        'Tailored presenter persona & clean framing',
        'Natural voice cadence & lip-sync precision',
        'Product B-roll cutaways & explainer edits',
      ],
      platforms: 'Landing Pages · YouTube · SaaS',
      deliveryNote: 'First Delivery Within 24–48 Hours',
      ctaLabel: 'Book AI Spokesperson',
      guidePath: '/ai-spokesperson-videos',
      accentGradient: 'from-[#C084FC] to-[#38BDF8]',
      visualKind: 'spokesperson',
      icon: UserCheck,
    },
  ];

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-[#050508] border-t border-white/[0.08] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-20 -left-24 w-[460px] h-[360px] bg-[#8B5CF6]/[0.09] blur-[150px] pointer-events-none rounded-full"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 -right-24 w-[460px] h-[360px] bg-[#38BDF8]/[0.08] blur-[150px] pointer-events-none rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold tracking-wider text-[#38BDF8] uppercase block mb-2.5">
              Three Core Video Ad Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-heading text-[#F8FAFC] tracking-[-0.02em] leading-tight [text-wrap:balance]">
              Three Focused Video Production Pillars for Global E-Commerce Brands.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#94A3B8] max-w-md leading-relaxed">
            Dedicated strictly to high-craft video creative production—not ad account management—for brands across the USA, UK, Canada, Australia, UAE, and Europe, with{' '}
            <strong className="text-[#F8FAFC]">first delivery within 24–48 hours</strong> after receiving project requirements and assets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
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
