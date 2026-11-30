import React from 'react';
import {
  Target,
  Compass,
  Sparkles,
  TrendingUp,
  CheckCircle,
  Mail,
  MessageSquare,
  Linkedin,
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext.tsx';
import { aboutIsmail } from '../assets/images.ts';

interface AboutProps {
  onOpenInquiry: () => void;
  studioMode?: boolean;
}

export const About: React.FC<AboutProps> = ({ onOpenInquiry, studioMode = false }) => {
  const { effectiveProfileImage } = useProfile();

  const approaches = [
    {
      title: 'Product-First Storytelling',
      icon: Compass,
      description:
        'Translating product features into relatable everyday stories—replacing cold sales pitches with clear customer problems, visual proof, and natural product adoption.',
    },
    {
      title: 'Scroll-Stopping Advertising Hooks',
      icon: Target,
      description:
        'The opening 1.5 to 3 seconds shape retention. Every ad begins with an intentional visual pattern interrupt, bold opening line, or sensory close-up built for social feeds.',
    },
    {
      title: 'Audience & Market Positioning',
      icon: CheckCircle,
      description:
        'Focusing each script around the clearest buying motivation—comfort, skin confidence, daily convenience, or gifting appeal—tailored to your target region.',
    },
    {
      title: 'AI UGC & CGI Production Workflow',
      icon: Sparkles,
      description:
        'Combining lifelike AI spokesperson and UGC workflows with cinematic 3D CGI visuals so brands can test fresh creative concepts without multi-week studio delays.',
    },
    {
      title: 'Platform-Native Ad Formatting',
      icon: TrendingUp,
      description:
        'Delivering creatives formatted directly for TikTok, Instagram Reels, Meta Feeds, and YouTube Shorts with clean safe-zones, dynamic captions, and cohesive pacing.',
    },
  ];

  const accentText = studioMode ? 'text-[#38BDF8]' : 'text-[#C7F36B]';
  const cardClass = studioMode
    ? 'bg-[#0B0C16]/75 backdrop-blur-xl border border-white/10'
    : 'bg-[#171C19] border border-[#2A332B]';

  return (
    <section
      id="about"
      className={`py-20 lg:py-28 relative overflow-hidden ${
        studioMode
          ? 'bg-[#07080F] border-t border-b border-white/[0.08]'
          : 'bg-[#111514] border-t border-b border-[#2A332B]'
      }`}
    >
      {studioMode && (
        <div
          aria-hidden="true"
          className="absolute bottom-20 left-1/4 w-[480px] h-[300px] bg-[#8B5CF6]/[0.06] blur-[140px] pointer-events-none"
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-14">
          <span className={`text-xs font-mono font-semibold tracking-wider uppercase block mb-2 ${accentText}`}>
            Founder &amp; Creative Strategist
          </span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold font-heading tracking-tight ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>
            ABOUT ISMAIL SARDER.
          </h2>
        </div>

        {/* Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Portrait & Direct Contact Column */}
          <div className="lg:col-span-5 space-y-6">
            <div
              className={`relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl group ${
                studioMode
                  ? 'border border-white/15 bg-[#0B0C16] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_-15px_rgba(139,92,246,0.35)]'
                  : 'border border-[#2A332B] bg-[#171C19]'
              }`}
            >
              <img
                src={effectiveProfileImage}
                alt="Ismail Sarder — AI UGC & Video Ad Specialist"
                width={512}
                height={512}
                loading={studioMode ? 'lazy' : 'eager'}
                decoding="async"
                onError={(e) => {
                  if (e.currentTarget.src !== aboutIsmail) {
                    e.currentTarget.src = aboutIsmail;
                  }
                }}
                className="block w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />

              <div
                className={`absolute bottom-2.5 left-2.5 right-2.5 p-3 sm:bottom-4 sm:left-4 sm:right-4 sm:p-4 rounded-xl backdrop-blur-md text-left ${
                  studioMode
                    ? 'bg-[#050508]/85 border border-white/15'
                    : 'bg-[#090A0B]/85 border border-[#2A332B]'
                }`}
              >
                <span className={`text-xs font-bold font-heading block ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>
                  ISMAIL SARDER
                </span>
                <span className={`text-[11px] block mt-0.5 ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
                  AI UGC &amp; Video Ad Creative Specialist
                </span>
                <div
                  className={`mt-2 pt-2 sm:mt-2.5 sm:pt-2.5 border-t flex items-center justify-between gap-2 text-[10px] font-mono ${
                    studioMode ? 'border-white/10 text-[#38BDF8]' : 'border-[#2A332B] text-[#C7F36B]'
                  }`}
                >
                  <span>INTERNATIONAL CLIENT FOCUS</span>
                  <span className="shrink-0">USA · UK · CA · AU · EU</span>
                </div>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className={`${cardClass} rounded-xl p-5 space-y-3`}>
              <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold block ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
                Direct Communication Channels
              </span>
              <div className="flex flex-col gap-2 text-xs">
                <a
                  href="mailto:hossenmeismail@gmail.com"
                  className={`flex items-center gap-2.5 transition-colors py-1 min-h-[36px] ${
                    studioMode ? 'text-[#F8FAFC] hover:text-[#38BDF8]' : 'text-[#F5F5F0] hover:text-[#C7F36B]'
                  }`}
                >
                  <Mail className={`w-4 h-4 shrink-0 ${accentText}`} />
                  <span>hossenmeismail@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/8801648861141"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2.5 transition-colors py-1 min-h-[36px] ${
                    studioMode ? 'text-[#F8FAFC] hover:text-[#38BDF8]' : 'text-[#F5F5F0] hover:text-[#C7F36B]'
                  }`}
                >
                  <MessageSquare className={`w-4 h-4 shrink-0 ${accentText}`} />
                  <span>WhatsApp: +8801648861141</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/ismail-sarder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2.5 transition-colors py-1 min-h-[36px] ${
                    studioMode ? 'text-[#F8FAFC] hover:text-[#38BDF8]' : 'text-[#F5F5F0] hover:text-[#C7F36B]'
                  }`}
                >
                  <Linkedin className={`w-4 h-4 shrink-0 ${accentText}`} />
                  <span>linkedin.com/in/ismail-sarder</span>
                </a>
              </div>
            </div>

            {/* Studio Quick Facts */}
            <div className={`${cardClass} rounded-xl p-5 space-y-2.5`}>
              <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold block ${accentText}`}>
                Studio Profile &amp; Transparency
              </span>
              <dl className="grid grid-cols-1 gap-2 text-xs">
                <div className={`flex justify-between gap-2 border-b pb-1.5 ${studioMode ? 'border-white/10' : 'border-[#2A332B]/60'}`}>
                  <dt className={studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}>Starting Launch Rates</dt>
                  <dd className={`font-mono font-semibold ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>$25 UGC · $45 CGI · $79 Comm.</dd>
                </div>
                <div className={`flex justify-between gap-2 border-b pb-1.5 ${studioMode ? 'border-white/10' : 'border-[#2A332B]/60'}`}>
                  <dt className={studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}>Aspect Ratios</dt>
                  <dd className={`font-mono ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>9:16, 4:5, 1:1, 16:9, 3:4, 4:3</dd>
                </div>
                <div className={`flex justify-between gap-2 border-b pb-1.5 ${studioMode ? 'border-white/10' : 'border-[#2A332B]/60'}`}>
                  <dt className={studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}>First Delivery</dt>
                  <dd className={`font-mono font-semibold ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>Within 24–48 Hours*</dd>
                </div>
                <div className={`pt-0.5 text-[11px] leading-relaxed ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
                  *Timeline starts after receiving project requirements &amp; product assets. Public case studies are explicitly labeled{' '}
                  <strong className={studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}>Concept Project</strong> (studio demonstrations) or{' '}
                  <strong className={studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}>Client Project</strong>.
                </div>
              </dl>
            </div>
          </div>

          {/* Bio & Creative Approach Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className={`space-y-4 text-base sm:text-lg leading-relaxed ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>
              <p className={`font-semibold text-xl sm:text-2xl font-heading [text-wrap:balance] ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>
                &ldquo;Strong creative wins attention before a viewer ever reads the ad copy. My focus is turning product benefits into clear, believable video ads built to convert.&rdquo;
              </p>
              <p className={`text-sm sm:text-base ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
                I work directly with direct-to-consumer e-commerce founders, Shopify store owners, marketing teams, and growth-focused brands serving buyers across the United States, United Kingdom, UAE, Canada, Australia, and Europe.
              </p>
              <p className={`text-sm sm:text-base ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
                Every project blends structured direct-response scripting, realistic AI creators or photorealistic CGI product staging, and disciplined social editing—giving your ad account clean, ready-to-launch creative assets without multi-week physical shipping bottlenecks.
              </p>
            </div>

            {/* Strategic Pillars */}
            <div className={`space-y-4 pt-6 border-t ${studioMode ? 'border-white/10' : 'border-[#2A332B]'}`}>
              <h3 className={`text-xs font-bold font-mono uppercase tracking-wider ${studioMode ? 'text-[#C084FC]' : 'text-[#C7F36B]'}`}>
                Creative Studio Methodology
              </h3>

              <div className="space-y-3.5">
                {approaches.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`p-4 rounded-xl border transition-colors ${
                      studioMode
                        ? 'bg-[#0B0C16]/75 backdrop-blur-xl border-white/10 hover:border-[#38BDF8]/45'
                        : 'bg-[#171C19] border-[#2A332B] hover:border-[#C7F36B]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className={`text-xs font-mono font-bold ${accentText}`}>
                        0{idx + 1}.
                      </span>
                      <h4 className={`text-sm font-bold font-heading ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>
                        {item.title}
                      </h4>
                    </div>
                    <p className={`text-xs leading-relaxed pl-7 ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenInquiry}
                className={`px-6 py-3.5 text-xs font-bold font-heading uppercase tracking-wider rounded-md transition-all cursor-pointer min-h-[46px] ${
                  studioMode
                    ? 'text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] hover:brightness-110 shadow-lg shadow-[#8B5CF6]/25'
                    : 'text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] shadow-md'
                }`}
              >
                Start a Project With Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
