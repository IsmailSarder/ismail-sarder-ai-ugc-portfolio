import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Video, Box, UserCheck, Check } from 'lucide-react';
import { useTilt3D } from '../lib/studioTheme.ts';

interface CombinedServiceSectionProps {
  onExploreCategory: (category: 'AI UGC Ads' | 'AI Video Ads' | 'CGI Product Ads') => void;
}

interface PillarItem {
  index: string;
  title: string;
  categoryKey: 'AI UGC Ads' | 'AI Video Ads' | 'CGI Product Ads';
  subtitle: string;
  description: string;
  highlights: string[];
  ctaText: string;
  icon: React.ComponentType<{ className?: string }>;
  accentFrom: string;
  accentTo: string;
}

const GlassPillarCard: React.FC<{
  item: PillarItem;
  idx: number;
  onExploreCategory: (category: 'AI UGC Ads' | 'AI Video Ads' | 'CGI Product Ads') => void;
}> = ({ item, idx, onExploreCategory }) => {
  const Icon = item.icon;
  const { ref, isHovered, glare, tiltStyle, handlers } = useTilt3D(7, 1.02);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="perspective-1000 h-full"
    >
      <div
        ref={ref}
        {...handlers}
        style={tiltStyle}
        className={`relative h-full rounded-2xl bg-[#0B0C16]/75 backdrop-blur-xl border p-6 sm:p-8 flex flex-col justify-between overflow-hidden group transition-colors duration-300 ${
          isHovered
            ? 'border-[#38BDF8]/70 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9),0_0_36px_-8px_rgba(139,92,246,0.35)]'
            : 'border-white/10 shadow-[0_14px_38px_-12px_rgba(0,0,0,0.8)]'
        }`}
      >
        {/* Interactive 3D Cursor Specular Glare */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-screen"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle 300px at ${glare.x}% ${glare.y}%, rgba(56, 189, 248, 0.2), rgba(139, 92, 246, 0.12) 40%, transparent 72%)`,
          }}
        />

        {/* Top Luminous Edge Line */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.accentFrom} ${item.accentTo} opacity-60 group-hover:opacity-100 transition-opacity`}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-mono font-bold text-[#38BDF8] tracking-wider">
              {item.index}
            </span>
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#C084FC] group-hover:bg-gradient-to-br group-hover:from-[#8B5CF6] group-hover:to-[#38BDF8] group-hover:text-white group-hover:border-transparent transition-all duration-300">
              <Icon className="w-5 h-5" />
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors mb-1.5">
            {item.title}
          </h3>
          <p className="text-xs font-mono text-[#C084FC] mb-4">{item.subtitle}</p>
          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-6">
            {item.description}
          </p>

          <div className="space-y-2.5 pt-4 border-t border-white/10 mb-7">
            {item.highlights.map((hl) => (
              <div key={hl} className="flex items-center gap-2.5 text-xs text-[#E2E8F0]">
                <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                <span>{hl}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onExploreCategory(item.categoryKey)}
          className="relative z-10 w-full py-3.5 px-5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-white bg-white/[0.06] hover:bg-gradient-to-r hover:from-[#8B5CF6] hover:to-[#38BDF8] border border-white/15 hover:border-transparent active:scale-[0.99] rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[46px] whitespace-nowrap"
        >
          <span>{item.ctaText}</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

export const CombinedServiceSection: React.FC<CombinedServiceSectionProps> = ({
  onExploreCategory,
}) => {
  const approaches: PillarItem[] = [
    {
      index: '01 · SIGNATURE SERVICE',
      title: 'AI UGC Video Ads',
      categoryKey: 'AI UGC Ads',
      subtitle: 'From $25 · 1–4 Day Delivery',
      description:
        'Native creator-style vertical video ads built with authentic speech pacing, natural product demonstrations, and testable opening hooks for TikTok and Reels.',
      highlights: [
        'Creator Testimonial & Problem-Solution Hooks',
        'Alternative Opening Split-Test Variations',
        'Burned-In Kinetic Captions & Clean Master',
      ],
      ctaText: 'Explore AI UGC Ads',
      icon: Video,
      accentFrom: 'from-[#8B5CF6]',
      accentTo: 'to-[#38BDF8]',
    },
    {
      index: '02 · SIGNATURE SERVICE',
      title: 'CGI Product Ads',
      categoryKey: 'CGI Product Ads',
      subtitle: 'From $45 · 2–7 Day Delivery',
      description:
        'Photorealistic 3D CGI product commercials featuring sculpted dark-studio reflections, macro detail reveals, and dynamic kinetic camera motion.',
      highlights: [
        '3D Product Staging & Dramatic Studio Lighting',
        '16:9 Launch Films & 9:16 Social Cutdowns',
        'Beauty, Fragrance, Sneakers & Tech Hardware',
      ],
      ctaText: 'Explore CGI Commercials',
      icon: Box,
      accentFrom: 'from-[#38BDF8]',
      accentTo: 'to-[#6366F1]',
    },
    {
      index: '03 · SIGNATURE SERVICE',
      title: 'AI Spokesperson Videos',
      categoryKey: 'AI Video Ads',
      subtitle: 'From $25 · 1–4 Day Delivery',
      description:
        'Articulate AI brand presenters and founder-style explainers calibrated with natural regional accents for international e-commerce and SaaS campaigns.',
      highlights: [
        'US, UK, UAE, Canadian & European Accents',
        'Direct-Response Scripting & Studio Framing',
        'Multi-Ratio 9:16, 4:5, 1:1 & 16:9 Exports',
      ],
      ctaText: 'Explore Presenter Work',
      icon: UserCheck,
      accentFrom: 'from-[#C084FC]',
      accentTo: 'to-[#38BDF8]',
    },
  ];

  return (
    <section
      id="core-pillars"
      className="py-18 sm:py-24 bg-[#050508] border-t border-white/[0.08] relative overflow-hidden"
    >
      {/* Subtle Ambient Purple & Blue Wash */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/4 w-[480px] h-[300px] bg-[#8B5CF6]/[0.07] blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-[480px] h-[300px] bg-[#38BDF8]/[0.06] blur-[140px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <span className="text-xs font-mono font-semibold tracking-wider text-[#38BDF8] uppercase block mb-2.5">
            Core Studio Disciplines
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-heading text-[#F8FAFC] tracking-[-0.02em] mb-3.5 [text-wrap:balance]">
            AI UGC, CGI Product Ads &amp; Spokesperson Films Engineered to Convert.
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-[#94A3B8] leading-relaxed">
            Built for direct-to-consumer brands across the USA, UK, UAE, Canada, Australia, and Europe seeking studio-grade visual differentiation without traditional shoot delays.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {approaches.map((item, idx) => (
            <GlassPillarCard
              key={item.title}
              item={item}
              idx={idx}
              onExploreCategory={onExploreCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
