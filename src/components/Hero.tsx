import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, ArrowRight, Film } from 'lucide-react';
import { useProfile } from '../context/ProfileContext.tsx';
import { aboutIsmail } from '../assets/images.ts';
import type { PortfolioItem } from './VideoModal.tsx';
import { portfolioService, DEFAULT_INITIAL_PROJECTS } from '../lib/portfolioService.ts';
import { enrichPortfolioItem } from '../lib/caseStudyEnrichment.ts';
import { normalizeAspectRatio } from '../lib/videoAspectRatios.ts';
import type { StudioFocusMode } from './HeroStudio3DCanvas.tsx';

const HeroStudio3DCanvas = lazy(() =>
  import('./HeroStudio3DCanvas.tsx').then((m) => ({ default: m.HeroStudio3DCanvas }))
);

const VideoModal = lazy(() =>
  import('./VideoModal.tsx').then((m) => ({ default: m.VideoModal }))
);

import type { SupabaseProject } from '../lib/supabase.ts';

interface HeroProps {
  onOpenInquiry: () => void;
  initialProjects?: SupabaseProject[];
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry, initialProjects }) => {
  const { effectiveProfileImage } = useProfile();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [canRender3D, setCanRender3D] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);
  const [focusMode, setFocusMode] = useState<StudioFocusMode>('all');

  const sourceSeed =
    initialProjects && initialProjects.length > 0
      ? initialProjects.find((p) => p.video_url && (p.aspect_ratio === '9:16' || p.is_featured)) ||
        initialProjects[0]
      : DEFAULT_INITIAL_PROJECTS[0];

  const defaultFeatured: PortfolioItem = enrichPortfolioItem({
    id: sourceSeed.id,
    title: sourceSeed.title,
    category: sourceSeed.category,
    serviceType: 'AI UGC Ads',
    duration: sourceSeed.duration || '',
    format: sourceSeed.format || '9:16 Vertical Video',
    thumbnail: sourceSeed.thumbnail_url,
    videoUrl: sourceSeed.video_url,
    video_url: sourceSeed.video_url,
    aspect_ratio: normalizeAspectRatio(
      sourceSeed.aspect_ratio,
      sourceSeed.video_width,
      sourceSeed.video_height
    ),
    aspectRatio: normalizeAspectRatio(
      sourceSeed.aspect_ratio,
      sourceSeed.video_width,
      sourceSeed.video_height
    ),
    video_width: sourceSeed.video_width,
    video_height: sourceSeed.video_height,
    brand_name: sourceSeed.brand_name,
    brandName: sourceSeed.brand_name,
    hook: sourceSeed.hook || '',
    angle: sourceSeed.angle || sourceSeed.category || 'Honest Routine Review',
    isConcept: !sourceSeed.brand_name,
    overview: sourceSeed.description,
    targetMarket: 'USA, UK, Canada, Australia, UAE & Europe',
  });

  const [featuredItem, setFeaturedItem] = useState<PortfolioItem>(defaultFeatured);

  // Load actual featured vertical Supabase video asset so preview never uses placeholder stubs
  useEffect(() => {
    let active = true;
    portfolioService.getPublishedProjects().then(({ data }) => {
      if (!active || !data || data.length === 0) return;
      const preferred =
        data.find(
          (p) =>
            p.video_url &&
            (p.aspect_ratio === '9:16' || p.is_featured)
        ) || data[0];

      if (preferred && preferred.video_url) {
        const mapped = enrichPortfolioItem({
          id: preferred.id,
          title: preferred.title,
          category: preferred.category,
          serviceType: 'AI UGC Ads',
          duration: preferred.duration || '',
          format: preferred.format || '9:16 Vertical Video',
          thumbnail: preferred.thumbnail_url,
          videoUrl: preferred.video_url,
          video_url: preferred.video_url,
          aspect_ratio: normalizeAspectRatio(
            preferred.aspect_ratio,
            preferred.video_width,
            preferred.video_height
          ),
          aspectRatio: normalizeAspectRatio(
            preferred.aspect_ratio,
            preferred.video_width,
            preferred.video_height
          ),
          video_width: preferred.video_width,
          video_height: preferred.video_height,
          brand_name: preferred.brand_name,
          brandName: preferred.brand_name,
          hook: preferred.hook || '',
          angle: preferred.angle || preferred.category,
          isConcept: !preferred.brand_name,
          overview: preferred.description,
          targetMarket: 'USA, UK, UAE, Canada & Europe',
        });
        if (preferred.video_url !== defaultFeatured.video_url) {
          setFeaturedItem(mapped);
        }
      }
    });
    return () => {
      active = false;
    };
  }, [defaultFeatured.video_url]);

  const hasInteractedOrTimedOutRef = useRef(false);

  // Enable lazy WebGL Three.js scene ONLY after first user interaction (scroll, pointer, key)
  // or after 4s idle, and ONLY on desktop screens >= 1024px without reduced-motion.
  useEffect(() => {
    let timerId: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    const interactionEvents = [
      'scroll',
      'pointerdown',
      'pointermove',
      'keydown',
      'touchstart',
      'wheel',
    ] as const;

    const cleanupTriggers = () => {
      if (timerId !== undefined) {
        clearTimeout(timerId);
        timerId = undefined;
      }
      interactionEvents.forEach((evt) => {
        window.removeEventListener(evt, handleTrigger);
      });
    };

    const probeAndEnable3D = () => {
      if (cancelled) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = window.innerWidth >= 1024;
      if (reducedMotion || !isDesktop) {
        setCanRender3D(false);
        return;
      }
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        const ok = Boolean(gl);
        if (gl) {
          gl.getExtension('WEBGL_lose_context')?.loseContext();
        }
        setCanRender3D(ok);
      } catch {
        setCanRender3D(false);
      }
    };

    function handleTrigger() {
      hasInteractedOrTimedOutRef.current = true;
      cleanupTriggers();
      probeAndEnable3D();
    }

    const evaluate3DCapability = () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = window.innerWidth >= 1024;
      if (reducedMotion || !isDesktop) {
        cleanupTriggers();
        setCanRender3D(false);
        return;
      }

      if (hasInteractedOrTimedOutRef.current) {
        probeAndEnable3D();
        return;
      }

      cleanupTriggers();
      interactionEvents.forEach((evt) => {
        window.addEventListener(evt, handleTrigger, { passive: true, once: true });
      });
      timerId = setTimeout(handleTrigger, 4000);
    };

    evaluate3DCapability();
    window.addEventListener('resize', evaluate3DCapability, { passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener('resize', evaluate3DCapability);
      cleanupTriggers();
    };
  }, []);

  // Configure iOS/Android inline attributes on mobile fallback player
  const phoneRef = useRef<HTMLDivElement>(null);
  const [phoneTilt, setPhoneTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHoveringPhone, setIsHoveringPhone] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    const vid = videoRef.current;
    if (vid) {
      vid.setAttribute('webkit-playsinline', 'true');
      vid.setAttribute('x5-playsinline', 'true');
    }
  }, []);

  const handlePhoneMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isTouchDevice || !phoneRef.current) return;
      const rect = phoneRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const maxTilt = 7;
      setPhoneTilt({
        x: ((mouseY - centerY) / centerY) * -maxTilt,
        y: ((mouseX - centerX) / centerX) * maxTilt,
      });
    },
    [isTouchDevice]
  );

  const handlePhoneMouseLeave = () => {
    setIsHoveringPhone(false);
    setPhoneTilt({ x: 0, y: 0 });
  };

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById('portfolio');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const targetMarkets = ['USA', 'UK', 'Canada', 'Australia', 'UAE', 'Europe'];
  const coreCapabilities = [
    {
      label: '3 Core Services',
      value: 'AI UGC · CGI · Spokesperson',
      detail: 'Direct-response creator reels, 3D product spots & explainers',
    },
    {
      label: 'Introductory Launch',
      value: 'From $25',
      detail: 'Launch pricing reserved for first 3–5 partner brands',
    },
    {
      label: 'First Delivery',
      value: 'Within 24–48 Hours',
      detail: 'Starts after receiving project requirements & brand assets',
    },
    {
      label: 'Ad Ratio Mastery',
      value: '9:16 · 4:5 · 1:1 · 16:9',
      detail: 'Ready for TikTok, Instagram Reels, Meta & YouTube campaigns',
    },
  ];

  const previewOriginLabel =
    featuredItem.brand_name || featuredItem.brandName
      ? 'Client Project'
      : 'Concept Project';

  const studioFeaturedReelCard = (
    <div className="relative w-full max-w-[310px] sm:max-w-[340px] mx-auto">
      {/* Purple & Electric Blue Volumetric Glow */}
      <div className="absolute -inset-3 bg-gradient-to-tr from-[#8B5CF6]/30 via-[#38BDF8]/20 to-transparent rounded-[32px] blur-xl -z-10 pointer-events-none" />

      <div
        ref={phoneRef}
        onMouseMove={handlePhoneMouseMove}
        onMouseEnter={() => setIsHoveringPhone(true)}
        onMouseLeave={handlePhoneMouseLeave}
        style={{
          transform:
            !isTouchDevice && isHoveringPhone
              ? `perspective(1000px) rotateX(${phoneTilt.x}deg) rotateY(${phoneTilt.y}deg) scale3d(1.015, 1.015, 1)`
              : undefined,
          transformStyle: 'preserve-3d',
          transition: isHoveringPhone
            ? 'transform 0.1s ease-out'
            : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative bg-[#0B0C14] border border-white/15 rounded-[26px] p-2.5 sm:p-3 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden hover:border-[#38BDF8]/60 transition-colors"
      >
        <div className="flex items-center justify-between px-2.5 py-1.5 text-[10px] sm:text-[11px] text-[#94A3B8] font-mono border-b border-white/10 mb-2">
          <span className="font-semibold text-[#F8FAFC]">STUDIO FEATURED REEL</span>
          <span className="text-[#38BDF8]">{featuredItem.aspect_ratio || '9:16'}</span>
        </div>

        <div
          onClick={() => setIsPreviewModalOpen(true)}
          className="relative aspect-[9/16] rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-white/10 cursor-pointer"
        >
          <video
            ref={videoRef}
            src={featuredItem.video_url || featuredItem.videoUrl}
            poster={featuredItem.thumbnail || '/images/hero_ugc_beauty_showcase_1793804788830.webp'}
            width={featuredItem.video_width || 360}
            height={featuredItem.video_height || 640}
            loop
            muted={isMuted}
            playsInline
            preload="none"
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="w-full h-full object-contain bg-black"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] px-2 py-0.5 rounded font-mono">
              {previewOriginLabel}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="min-w-[36px] min-h-[36px] p-2 flex items-center justify-center bg-black/75 hover:bg-black text-white rounded-full border border-white/20 transition-colors cursor-pointer"
                aria-label={isPlaying ? 'Pause video preview' : 'Play video preview'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />}
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                className="min-w-[36px] min-h-[36px] p-2 flex items-center justify-center bg-black/75 hover:bg-black text-white rounded-full border border-white/20 transition-colors cursor-pointer"
                aria-label={isMuted ? 'Unmute video preview' : 'Mute video preview'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="absolute bottom-2.5 left-2.5 right-2.5 space-y-2 pointer-events-none z-10">
            <div className="bg-[#070810]/85 p-2.5 rounded-lg border border-white/10 text-left">
              <span className="text-[10px] font-mono text-[#38BDF8] uppercase block">
                {featuredItem.category}
              </span>
              <p className="text-[11px] sm:text-xs font-semibold text-[#F8FAFC] leading-snug line-clamp-2 mt-0.5">
                {featuredItem.title}
              </p>
            </div>

            <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] h-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsPreviewModalOpen(true)}
          className="mt-2.5 w-full flex items-center justify-between gap-2 text-[10px] xl:text-[11px] font-mono text-[#94A3B8] hover:text-[#38BDF8] px-1 py-0.5 transition-colors cursor-pointer"
        >
          <span>OPEN FULL CASE STUDY</span>
          <span className="text-[#38BDF8] font-bold shrink-0">WATCH REEL &rarr;</span>
        </button>
      </div>
    </div>
  );

  const showLive3D = canRender3D && !webglFallback;

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 bg-[#050508] overflow-hidden"
    >
      {/* Ambient Deep Purple & Electric Blue Volumetric Studio Glows */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-[420px] sm:w-[640px] h-[420px] sm:h-[640px] rounded-full bg-[#8B5CF6]/[0.16] blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/4 -right-24 w-[380px] sm:w-[620px] h-[380px] sm:h-[620px] rounded-full bg-[#38BDF8]/[0.14] blur-[150px] pointer-events-none"
      />
      {/* Architectural perspective floor grid hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-56 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(139,92,246,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.16) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(to top, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column: Futuristic Studio Positioning & CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left">
            {/* Creator Attribution Line (No pill box, no pulsing dots) */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider text-[#94A3B8] uppercase mb-5"
            >
              <img
                src={effectiveProfileImage}
                alt="Ismail Sarder — AI UGC Video Ads Creator & Creative Studio"
                width={36}
                height={36}
                decoding="async"
                onError={(e) => {
                  if (e.currentTarget.src !== aboutIsmail) {
                    e.currentTarget.src = aboutIsmail;
                  }
                }}
                className="block w-9 h-9 rounded-full object-cover object-top border border-[#8B5CF6]/70 shrink-0"
              />
              <span className="text-[#F8FAFC] font-bold tracking-widest">ISMAIL SARDER</span>
              <span aria-hidden="true" className="text-white/25">/</span>
              <span className="text-[#38BDF8] font-mono text-[11px]">
                AI UGC · CGI Product Ads · AI Spokesperson
              </span>
            </motion.div>

            {/* Primary Requested H1 Headline */}
            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold font-heading text-[#F8FAFC] tracking-[-0.03em] leading-[1.04] mb-6 [text-wrap:balance]"
            >
              I Create AI-Powered Video Ads That{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] via-[#8B5CF6] to-[#38BDF8]">
                Make Brands Stand Out.
              </span>
            </motion.h1>

            {/* Concise International Agency Copy */}
            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-xl mb-3 font-sans"
            >
              Conversion-focused AI UGC Video Ads, CGI Product Ads, and AI Spokesperson Videos crafted for brands launching on TikTok, Instagram Reels, Meta, and YouTube.
            </motion.p>

            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-lg mb-8"
            >
              Built for beauty, skincare, fashion, and tech brands across the USA, UK, Canada, and Australia—with{' '}
              <strong className="text-[#F8FAFC]">fast turnaround</strong> after receiving requirements &amp; assets.
            </motion.p>

            {/* Primary Two Action Buttons + Quick Reel Link */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-6 flex-wrap"
            >
              <a
                href="#portfolio"
                onClick={handleExploreClick}
                className="group px-7 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] hover:from-[#7C3AED] hover:to-[#0EA5E9] active:scale-[0.98] rounded-xl transition-all duration-200 shadow-[0_0_32px_rgba(139,92,246,0.35)] flex items-center justify-center gap-2.5 cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="px-7 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#F8FAFC] hover:text-[#38BDF8] bg-[#0B0C14] hover:bg-[#121426] border border-white/15 hover:border-[#38BDF8]/60 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
              >
                <span>Hire Me — Let&apos;s Work Together</span>
              </button>
            </motion.div>

            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="mb-8"
            >
              <button
                type="button"
                onClick={() => setIsPreviewModalOpen(true)}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#38BDF8] hover:text-[#C084FC] transition-colors cursor-pointer py-1"
              >
                <Film className="w-3.5 h-3.5" />
                <span>Watch Featured Case Study Reel ({featuredItem.duration})</span>
              </button>
            </motion.div>

            {/* Target Markets Line (Unboxed clean metadata) */}
            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="pt-5 border-t border-white/10"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] block mb-2">
                Serving E-Commerce Brands Worldwide
              </span>
              <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs sm:text-sm text-[#F8FAFC] font-medium">
                {targetMarkets.map((market, index) => (
                  <React.Fragment key={market}>
                    <span>{market}</span>
                    {index < targetMarkets.length - 1 && (
                      <span aria-hidden="true" className="text-[#8B5CF6]/70">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Static WebP Stage Poster / Lazy Desktop Three.js 3D Stage + Studio Featured Reel */}
          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-center">
              <div className="md:col-span-7 relative w-full h-[360px] sm:h-[440px] lg:h-[560px] rounded-3xl border border-white/10 bg-[#070811] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.9)]">
                {/* Subtle inner volumetric radial glow behind WebGL / static poster */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 35%, rgba(139,92,246,0.18), transparent 55%), radial-gradient(circle at 75% 65%, rgba(56,189,248,0.16), transparent 55%)',
                  }}
                />
                {showLive3D ? (
                  <Suspense
                    fallback={
                      <img
                        src="/images/hero_ugc_beauty_showcase_1793804788830.webp"
                        alt="AI UGC Video Ads & CGI Commercial Creative Studio Showcase"
                        width={768}
                        height={1376}
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                        className="relative w-full h-full object-cover object-top"
                      />
                    }
                  >
                    <HeroStudio3DCanvas
                      focusMode={focusMode}
                      onFocusChange={setFocusMode}
                      onContextLostFallback={() => setWebglFallback(true)}
                    />
                  </Suspense>
                ) : (
                  <img
                    src="/images/hero_ugc_beauty_showcase_1793804788830.webp"
                    alt="AI UGC Video Ads & CGI Commercial Creative Studio Showcase"
                    width={768}
                    height={1376}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="relative w-full h-full object-cover object-top"
                  />
                )}
              </div>

              <div className="md:col-span-5 flex justify-center">
                {studioFeaturedReelCard}
              </div>
            </div>
          </div>
        </div>

        {/* Truthful Studio Capabilities Strip (Anchored below split) */}
        <div className="mt-14 sm:mt-16 pt-8 sm:pt-10 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {coreCapabilities.map((item) => (
            <div key={item.label}>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] block mb-1">
                {item.label}
              </span>
              <div className="text-base sm:text-xl font-extrabold font-heading text-[#F8FAFC] tracking-tight">
                {item.value}
              </div>
              <p className="text-xs text-[#94A3B8] mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Case Study Lightbox */}
      {isPreviewModalOpen && (
        <Suspense fallback={null}>
          <VideoModal
            item={featuredItem}
            onClose={() => setIsPreviewModalOpen(false)}
            onOrderSimilar={() => {
              setIsPreviewModalOpen(false);
              onOpenInquiry();
            }}
          />
        </Suspense>
      )}
    </section>
  );
};
