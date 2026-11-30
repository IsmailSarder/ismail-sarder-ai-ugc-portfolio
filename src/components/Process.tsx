import React from 'react';
import { motion } from 'motion/react';
import {
  MessageSquare,
  Search,
  PenTool,
  Cpu,
  Film,
  CheckCircle,
  Clock,
} from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Discovery & Brand Brief',
      subtitle: 'Product Goals & Asset Intake',
      icon: MessageSquare,
      timeframe: 'Step 1',
      description:
        'You share your product link, high-resolution product photos, target country (USA, UK, Canada, Australia, UAE, or Europe), and preferred ad format. The 24–48 hour delivery clock starts once requirements and assets are confirmed.',
      deliverables: [
        'Product & Offer Alignment',
        'Platform & Aspect Ratio Plan',
      ],
    },
    {
      step: '02',
      title: 'Audience & Angle Research',
      subtitle: 'Pain Points & Value Framing',
      icon: Search,
      timeframe: 'Step 2',
      description:
        'I review your customer objections, category positioning, and product benefits to pick the strongest creative angles for cold social traffic.',
      deliverables: [
        'Primary Buying Trigger',
        'Creative Concept Direction',
      ],
    },
    {
      step: '03',
      title: 'Hook & Script Writing',
      subtitle: 'First 3-Second Retention',
      icon: PenTool,
      timeframe: 'Step 3',
      description:
        'Writing a concise, conversational direct-response script paired with testable opening hooks designed to stop scrolling immediately.',
      deliverables: [
        'Opening Hook Options',
        'Structured Voiceover Script',
      ],
    },
    {
      step: '04',
      title: 'AI Video & CGI Production',
      subtitle: 'Creator & Visual Synthesis',
      icon: Cpu,
      timeframe: 'Step 4',
      description:
        'Producing realistic AI spokesperson scenes, product demonstrations, or 3D CGI visuals calibrated for your brand look and audience demographic.',
      deliverables: [
        'AI Creator or CGI Scenes',
        'Product Showcase Shots',
      ],
    },
    {
      step: '05',
      title: 'Editing, Captions & Audio',
      subtitle: 'Sound Design & Pacing',
      icon: Film,
      timeframe: 'Step 5',
      description:
        'Assembling tight rhythm-synced edits with burned-in readable captions, clean SFX, balanced voiceover, and music matched to social feeds.',
      deliverables: [
        'Dynamic Kinetic Captions',
        'Balanced Voice & Music Mix',
      ],
    },
    {
      step: '06',
      title: 'Delivery & Revisions',
      subtitle: 'Multi-Ratio Launch Readiness',
      icon: CheckCircle,
      timeframe: 'Step 6',
      description:
        'Exporting final master videos in your requested aspect ratios with included revisions so your media buyers can launch with confidence.',
      deliverables: [
        'Platform-Ready Master Files',
        'Included Polish Revisions',
      ],
    },
  ];

  return (
    <section
      id="process"
      className="py-20 lg:py-28 bg-[#050508] border-t border-white/[0.08] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/3 w-[500px] h-[300px] bg-[#38BDF8]/[0.06] blur-[140px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 sm:mb-16 gap-6">
          <div>
            <span className="text-xs font-mono font-semibold tracking-wider text-[#38BDF8] uppercase block mb-2">
              Creative Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#F8FAFC] tracking-[-0.02em]">
              Studio Process in 6 Clear Stages.
            </h2>
          </div>

          <p className="text-sm text-[#94A3B8] max-w-md leading-relaxed">
            A clear, collaborative six-stage workflow moving smoothly from asset intake to first delivery within 24–48 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#0B0C16]/75 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#38BDF8]/60 hover:-translate-y-1 transition-all duration-300 relative group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-2xl font-extrabold font-heading text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] to-[#38BDF8] tabular-nums">
                      {item.step}
                    </span>
                    <span className="text-[11px] font-mono text-[#94A3B8]">
                      {item.timeframe}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-white/[0.04] text-[#38BDF8] border border-white/10 group-hover:text-[#C084FC] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-bold font-heading text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <span className="text-[11px] font-mono text-[#94A3B8] block mb-3">
                    {item.subtitle}
                  </span>

                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8] font-bold block mb-1">
                    Stage Output
                  </span>
                  {item.deliverables.map((deliv) => (
                    <div key={deliv} className="text-xs text-[#E2E8F0] flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-[#0B0C16]/80 backdrop-blur-xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 flex items-center justify-center shrink-0 text-[#38BDF8]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold font-heading text-[#F8FAFC]">
                First Delivery Within 24–48 Hours
              </h3>
              <p className="text-xs text-[#94A3B8]">
                Production timeline starts right after receiving your project requirements and product assets—zero physical shipping delays.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="px-6 py-3 text-xs font-bold font-heading uppercase tracking-wider text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] hover:from-[#7C3AED] hover:to-[#0EA5E9] rounded-xl transition-all whitespace-nowrap min-h-[44px] inline-flex items-center shadow-md shadow-[#8B5CF6]/20"
          >
            Start Your Brief
          </a>
        </div>
      </div>
    </section>
  );
};
