import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, HelpCircle, ArrowUpRight } from 'lucide-react';

interface FAQProps {
  onOpenInquiry?: () => void;
}

export const HOMEPAGE_FAQS = [
  {
    question: 'What is an AI UGC video ad and how does it compare to traditional filming?',
    answer:
      'AI UGC combines realistic AI-generated creators, natural speech delivery, and focused product visuals to produce relatable social media video ads. Instead of waiting weeks to ship physical samples and book studio talent, brands receive fast turnaround after submitting project requirements and assets.',
  },
  {
    question: 'How fast is delivery and when does the timeline start?',
    answer:
      'Every service tier features First Delivery Within 24–48 Hours. The 24–48 hour clock starts immediately after we receive your project requirements and brand assets (product URL, high-resolution product photos, and target audience notes), with subsequent variations or revision polish turning around rapidly across EST, GMT, AEST, GST, and CET timezones.',
  },
  {
    question: 'Do you manage paid ad campaigns or ad accounts?',
    answer:
      'No—our studio focuses strictly on video creative production (AI UGC Video Ads, CGI Product Ads, and AI Spokesperson Videos) and conversion scriptwriting. We deliver clean, multi-ratio MP4 creative assets with full commercial usage rights so you or your media buyer can launch directly inside TikTok, Meta, Reels, or YouTube ad accounts.',
  },
  {
    question: 'What are your pricing tiers and introductory launch rates?',
    answer:
      'Introductory launch rates for the first 3–5 clients start at $25 for AI UGC Video Ads (Starter $25, Growth $55, Pro $99), $45 for AI CGI Product Ads (Starter $45, Growth $95, Pro $179), and $79 for AI Commercial Videos (Starter $79, Growth $149, Premium $299). Custom bundles and price negotiation are welcome.',
  },
  {
    question: 'Are the portfolio pieces Concept Projects or Client Projects?',
    answer:
      'Every case study in the portfolio is explicitly labeled as either a Concept Project (spec demonstrations built to showcase creative strategy, hooks, and visual quality) or a Client Project. You can filter directly between Concept Projects and Client Projects inside the portfolio section.',
  },
  {
    question: 'What do I need to share to get started?',
    answer:
      'All I need to start is your product or store URL, high-resolution product photos, your target country (such as USA, UK, Canada, Australia, UAE, or Europe), and any key product benefits or customer objections you want highlighted.',
  },
  {
    question: 'Which video aspect ratios and file formats are delivered?',
    answer:
      'Videos are exported in crisp HD / 4K MP4 tailored to your placements—9:16 vertical for TikTok, Instagram Reels, and YouTube Shorts, 4:5 or 1:1 for Meta Feed ads, and 16:9 widescreen for YouTube or hero web commercials, with 1 to 3 revision rounds and full commercial rights included.',
  },
];

export const FAQ: React.FC<FAQProps> = ({ onOpenInquiry }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = HOMEPAGE_FAQS;

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-22 lg:py-28 bg-[#050508] border-t border-white/[0.08] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-1/4 w-[440px] h-[300px] bg-[#8B5CF6]/[0.06] blur-[140px] pointer-events-none"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-xs font-mono font-semibold tracking-wider text-[#38BDF8] uppercase block mb-2.5">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.65rem] font-extrabold font-heading text-[#F8FAFC] tracking-[-0.02em]">
            CLEAR ANSWERS BEFORE YOU ORDER.
          </h2>
          <p className="text-xs sm:text-sm text-[#94A3B8] max-w-xl mx-auto mt-3 leading-relaxed">
            Key details on production workflow, aspect ratios, pricing flexibility, revisions, and commercial rights.
          </p>
        </motion.div>

        {/* Glassmorphism Accordion */}
        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `homepage-faq-btn-${index}`;
            const panelId = `homepage-faq-panel-${index}`;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl bg-[#0B0C16]/75 backdrop-blur-xl border overflow-hidden transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#38BDF8]/50 shadow-[0_14px_38px_-12px_rgba(56,189,248,0.2)]'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  id={buttonId}
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8]"
                >
                  <h3 className="text-sm sm:text-base font-bold font-heading text-[#F8FAFC] pr-2">
                    {faq.question}
                  </h3>
                  <div
                    className={`p-1.5 rounded-lg border shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'rotate-180 bg-gradient-to-br from-[#8B5CF6] to-[#38BDF8] text-white border-transparent'
                        : 'bg-white/[0.04] text-[#38BDF8] border-white/10'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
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
                    <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-[#94A3B8] leading-relaxed border-t border-white/10 pt-3.5">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Glass CTA Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-[#0B0C16]/80 backdrop-blur-xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B5CF6]/60 to-transparent"
          />
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-white/[0.04] text-[#C084FC] border border-white/10 shrink-0 hidden sm:block">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold font-heading text-[#F8FAFC]">
                Have a custom brief or campaign question?
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Message me directly on WhatsApp or send your brief below.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            onClick={onOpenInquiry}
            className="w-full sm:w-auto px-5 py-3 text-xs font-bold font-heading uppercase tracking-wider text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] hover:brightness-110 rounded-xl transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-[#8B5CF6]/20"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
