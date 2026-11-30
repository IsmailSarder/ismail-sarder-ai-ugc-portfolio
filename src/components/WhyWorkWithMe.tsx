import React from 'react';
import { motion } from 'motion/react';
import {
  Cpu,
  SplitSquareVertical,
  Smartphone,
  Target,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useTilt3D } from '../lib/studioTheme.ts';

interface WhyWorkWithMeProps {
  studioMode?: boolean;
}

const StudioPillarCard: React.FC<{
  item: {
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    description: string;
    benefit: string;
  };
  index: number;
}> = ({ item, index }) => {
  const Icon = item.icon;
  const { ref, isHovered, glare, tiltStyle, handlers } = useTilt3D(6, 1.015);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
      className="perspective-1000 h-full"
    >
      <div
        ref={ref}
        {...handlers}
        style={tiltStyle}
        className={`relative rounded-2xl bg-[#0B0C16]/75 backdrop-blur-xl border p-6 flex flex-col justify-between overflow-hidden h-full transition-colors duration-300 group ${
          isHovered
            ? 'border-[#38BDF8]/70 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.9),0_0_28px_-6px_rgba(56,189,248,0.28)]'
            : 'border-white/10'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-screen"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle 250px at ${glare.x}% ${glare.y}%, rgba(56, 189, 248, 0.16), rgba(139, 92, 246, 0.1) 42%, transparent 72%)`,
          }}
        />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div className="p-2.5 rounded-lg bg-white/[0.04] text-[#38BDF8] border border-white/10 group-hover:bg-gradient-to-br group-hover:from-[#8B5CF6] group-hover:to-[#38BDF8] group-hover:text-white group-hover:border-transparent transition-all">
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono text-[#94A3B8]">
              0{index + 1}
            </span>
          </div>

          <h3 className="text-base font-bold font-heading text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors mb-2.5">
            {item.title}
          </h3>

          <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
            {item.description}
          </p>
        </div>

        <div className="pt-4 border-t border-white/10 relative z-10">
          <span className="text-[11px] font-mono text-[#C084FC] font-semibold">
            {item.benefit}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export const WhyWorkWithMe: React.FC<WhyWorkWithMeProps> = ({ studioMode = false }) => {
  const pillars = [
    {
      title: 'Fast Production Without Studio Delays',
      icon: Cpu,
      description:
        'Receive your first video delivery within 24–48 hours after submitting project requirements and product assets—without waiting weeks for sample shipping or set bookings.',
      benefit: 'First Delivery Within 24–48 Hours',
    },
    {
      title: 'Multiple Hook & Angle Options',
      icon: SplitSquareVertical,
      description:
        'Test different opening hooks, problem-solution angles, and visual demos side by side to learn which message resonates most with your buyers.',
      benefit: 'Built for Creative Testing',
    },
    {
      title: 'Platform-Native Safe-Zone Framing',
      icon: Smartphone,
      description:
        'Every video is formatted for its intended placement—9:16 for TikTok and Reels, 4:5 or 1:1 for Meta Feeds, and 16:9 for YouTube and product pages.',
      benefit: 'Multi-Ratio Precision',
    },
    {
      title: 'Product-Focused Storytelling',
      icon: Target,
      description:
        'Visuals and voiceover focus clearly on how your product works, feels, and fits into a customer’s routine—reducing friction before clicking.',
      benefit: 'Clear Value Communication',
    },
    {
      title: 'Direct Founder Communication',
      icon: MessageCircle,
      description:
        'Work directly with Ismail Sarder from initial brief through revisions via email or WhatsApp—zero layers of agency miscommunication.',
      benefit: 'Responsive Collaboration',
    },
    {
      title: 'Full Commercial Rights Included',
      icon: ShieldCheck,
      description:
        'Once delivered, you own full commercial usage rights across social video campaigns, organic channels, and product pages with no recurring creator licensing fees.',
      benefit: 'Perpetual Ad Usage Rights',
    },
  ];

  return (
    <section
      id="why-work-with-me"
      className={`py-20 lg:py-28 relative overflow-hidden ${
        studioMode
          ? 'bg-[#07080F] border-t border-b border-white/[0.08]'
          : 'bg-[#111514] border-t border-b border-[#2A332B]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          <span
            className={`text-xs font-mono font-semibold tracking-wider uppercase block mb-2 ${
              studioMode ? 'text-[#38BDF8]' : 'text-[#C7F36B]'
            }`}
          >
            Why Work With Me
          </span>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold font-heading tracking-tight mb-4 [text-wrap:balance] ${
              studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'
            }`}
          >
            DESIGNED FOR SPEED, CLARITY &amp; CREATIVE PERFORMANCE.
          </h2>
          <p className={`text-sm leading-relaxed ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
            Practical advantages for international e-commerce brands that need consistent, high-standard video creative without traditional production overhead.
          </p>
        </div>

        {/* 6 Value Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, index) => {
            if (studioMode) {
              return <StudioPillarCard key={item.title} item={item} index={index} />;
            }

            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#171C19] border border-[#2A332B] rounded-xl p-6 flex flex-col justify-between hover:border-[#C7F36B]/50 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-2.5 rounded-lg bg-[#111514] text-[#C7F36B] border border-[#2A332B] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-[#A0A89F]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-heading text-[#F5F5F0] group-hover:text-[#C7F36B] transition-colors mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#A0A89F] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#2A332B]">
                  <span className="text-[11px] font-mono text-[#C7F36B] font-semibold">
                    {item.benefit}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
