import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { Play, ArrowUpRight, Video } from 'lucide-react';
import type { PortfolioItem } from './VideoModal.tsx';
import { getPresentationAspectRatio, normalizeAspectRatio } from '../lib/videoAspectRatios.ts';
import { deriveCaseStudyDetails } from '../lib/caseStudyEnrichment.ts';
import { getCaseStudyPath } from '../data/caseStudiesData.ts';
import { navigateToPath } from '../lib/seo.ts';

interface ProjectCard3DProps {
  project: PortfolioItem;
  index: number;
  onSelect: (project: PortfolioItem) => void;
  studioMode?: boolean;
}

export const ProjectCard3D: React.FC<ProjectCard3DProps> = ({
  project,
  index,
  onSelect,
  studioMode = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [glare, setGlare] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isTouchDevice || prefersReducedMotion || !cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const maxTilt = 10;
      const rotateX = ((mouseY - centerY) / centerY) * -maxTilt;
      const rotateY = ((mouseX - centerX) / centerX) * maxTilt;

      setTilt({ x: rotateX, y: rotateY });
      setGlare({
        x: (mouseX / rect.width) * 100,
        y: (mouseY / rect.height) * 100,
        opacity: 0.75,
      });
    },
    [isTouchDevice, prefersReducedMotion]
  );

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  const brandDisplayName = project.brand_name || project.brandName;
  const resolvedRatio = normalizeAspectRatio(
    project.aspect_ratio || project.aspectRatio,
    project.video_width || project.videoWidth,
    project.video_height || project.videoHeight
  );
  const cssAspectRatio = getPresentationAspectRatio(
    resolvedRatio,
    project.video_width || project.videoWidth,
    project.video_height || project.videoHeight
  );
  const derived = deriveCaseStudyDetails(project);
  const targetAudience = project.targetAudience || derived.targetAudience;
  const adHook = project.hook || derived.hook;
  const creativeConcept = project.creativeConcept || derived.creativeConcept;
  const deliverables = project.deliverables || derived.deliverables;
  const statusLabel = brandDisplayName ? 'Client Project' : 'Concept Project';

  const cardShellClass = studioMode
    ? isHovered
      ? 'bg-[#0B0C16]/80 backdrop-blur-xl border-[#38BDF8]/75 shadow-[0_24px_54px_-15px_rgba(0,0,0,0.95),0_0_32px_-6px_rgba(139,92,246,0.35)]'
      : 'bg-[#0B0C16]/75 backdrop-blur-xl border-white/10 shadow-[0_12px_32px_-10px_rgba(0,0,0,0.8)]'
    : isHovered
    ? 'bg-[#171C19] border-[#C7F36B]/80 shadow-[0_24px_54px_-15px_rgba(0,0,0,0.9),0_0_30px_-6px_rgba(199,243,107,0.2)]'
    : 'bg-[#171C19] border-[#2A332B] shadow-[0_12px_32px_-10px_rgba(0,0,0,0.7)]';

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="perspective-1000 h-full"
    >
      <div
        ref={cardRef}
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform:
            !isTouchDevice && !prefersReducedMotion
              ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${
                  isHovered ? 1.02 : 1
                }, ${isHovered ? 1.02 : 1}, 1)`
              : undefined,
          transformStyle: 'preserve-3d',
          transition: isHovered
            ? 'transform 0.08s ease-out, box-shadow 0.25s ease-out, border-color 0.25s ease-out'
            : 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.45s ease-out, border-color 0.3s ease-out',
        }}
        className={`group relative border rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer select-none h-full ${cardShellClass}`}
      >
        {/* Dynamic Specular Glare Sheen Overlay */}
        {!isTouchDevice && !prefersReducedMotion && (
          <div
            className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300 rounded-2xl mix-blend-screen"
            style={{
              opacity: glare.opacity,
              background: studioMode
                ? `radial-gradient(circle 320px at ${glare.x}% ${glare.y}%, rgba(56, 189, 248, 0.22) 0%, rgba(139, 92, 246, 0.14) 35%, transparent 70%)`
                : `radial-gradient(circle 320px at ${glare.x}% ${glare.y}%, rgba(199, 243, 107, 0.22) 0%, rgba(245, 245, 240, 0.06) 35%, transparent 70%)`,
            }}
          />
        )}

        {/* Top Media Stage — Honors Exact Saved Aspect Ratio with object-contain */}
        <div
          className={`relative h-60 sm:h-64 overflow-hidden flex items-center justify-center p-2.5 ${
            studioMode ? 'bg-[#050508]' : 'bg-[#090A0B]'
          }`}
          style={{ transform: 'translateZ(15px)' }}
        >
          {/* Ambient Blurred Backdrop */}
          <img
            src={project.thumbnail}
            alt=""
            aria-hidden="true"
            width={project.video_width || 360}
            height={project.video_height || 640}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-125 pointer-events-none"
          />

          {/* Proportional Aspect-Ratio Frame */}
          <div
            style={{ aspectRatio: cssAspectRatio }}
            className="relative z-10 h-full max-w-full rounded-lg overflow-hidden bg-black/70 border border-white/10 flex items-center justify-center"
          >
            <img
              src={project.thumbnail}
              alt={`${project.title} — ${project.category} video ad thumbnail`}
              width={project.video_width || 360}
              height={project.video_height || 640}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>

          <div
            className={`absolute inset-0 z-10 pointer-events-none ${
              studioMode
                ? 'bg-gradient-to-t from-[#0B0C16]/90 via-black/15 to-black/35'
                : 'bg-gradient-to-t from-[#171C19]/90 via-black/15 to-black/35'
            }`}
          />

          {/* Minimal Overlay Metadata */}
          <div
            className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono pointer-events-none z-20"
            style={{ transform: 'translateZ(25px)' }}
          >
            <span
              className={`text-[#F5F5F0] font-semibold backdrop-blur-md px-2.5 py-1 rounded border border-white/10 tabular-nums ${
                studioMode ? 'bg-[#050508]/85' : 'bg-[#090A0B]/85'
              }`}
            >
              {project.duration || '0:30'} · {resolvedRatio}
            </span>

            <span
              className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded border backdrop-blur-md ${
                brandDisplayName
                  ? studioMode
                    ? 'text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] border-transparent font-bold'
                    : 'text-[#090A0B] bg-[#C7F36B] border-[#C7F36B] font-bold'
                  : studioMode
                  ? 'text-[#F5F5F0] bg-[#050508]/85 border-white/15'
                  : 'text-[#F5F5F0] bg-[#090A0B]/85 border-white/15'
              }`}
            >
              {statusLabel}
            </span>
          </div>

          {/* Center Play Button */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
            style={{ transform: 'translateZ(40px)' }}
          >
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                studioMode
                  ? `bg-gradient-to-br from-[#8B5CF6] to-[#38BDF8] text-white shadow-[0_0_30px_rgba(56,189,248,0.45)] ${
                      isHovered
                        ? 'scale-110 opacity-100 shadow-[0_0_45px_rgba(139,92,246,0.75)]'
                        : 'scale-95 opacity-90 sm:opacity-0 group-hover:opacity-100'
                    }`
                  : `bg-[#C7F36B] text-[#090A0B] shadow-[0_0_30px_rgba(199,243,107,0.5)] ${
                      isHovered
                        ? 'scale-110 opacity-100 shadow-[0_0_45px_rgba(199,243,107,0.8)]'
                        : 'scale-95 opacity-90 sm:opacity-0 group-hover:opacity-100'
                    }`
              }`}
            >
              <Play className="w-6 h-6 ml-0.5 fill-current" />
            </div>
          </div>
        </div>

        {/* Structured Case Study Card Body */}
        <div
          className="p-5 flex-1 flex flex-col justify-between space-y-4"
          style={{ transform: 'translateZ(22px)' }}
        >
          <div className="space-y-3">
            {/* Category & Brand Line */}
            <div className={`flex items-center gap-2 text-[11px] font-mono flex-wrap ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
              <span className={`font-semibold uppercase tracking-wider ${studioMode ? 'text-[#38BDF8]' : 'text-[#C7F36B]'}`}>
                {project.category}
              </span>
              {brandDisplayName && (
                <>
                  <span aria-hidden="true" className={studioMode ? 'text-white/20' : 'text-[#2A332B]'}>·</span>
                  <span className={studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}>{brandDisplayName}</span>
                </>
              )}
            </div>

            {/* Project Title */}
            <h3
              className={`text-sm sm:text-base font-bold font-heading transition-colors duration-200 leading-snug line-clamp-2 ${
                studioMode
                  ? 'text-[#F8FAFC] group-hover:text-[#38BDF8]'
                  : 'text-[#F5F5F0] group-hover:text-[#C7F36B]'
              }`}
            >
              <a
                href={getCaseStudyPath(project.title)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                    e.stopPropagation();
                    return;
                  }
                  e.preventDefault();
                  e.stopPropagation();
                  navigateToPath(getCaseStudyPath(project.title));
                }}
                className="hover:underline underline-offset-4 focus:outline-none focus-visible:underline"
              >
                {project.title}
              </a>
            </h3>

            {/* Creative Concept */}
            <p className={`text-xs leading-relaxed line-clamp-2 ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
              {creativeConcept}
            </p>

            {/* Structured Case Study Specs */}
            <div
              className={`pt-2.5 border-t space-y-1.5 text-[11px] ${
                studioMode ? 'border-white/10' : 'border-[#2A332B]/70'
              }`}
            >
              <div className="flex items-start gap-2">
                <span className={`font-mono uppercase shrink-0 w-[68px] ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
                  Audience:
                </span>
                <span className={`line-clamp-1 ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>{targetAudience}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className={`font-mono uppercase shrink-0 w-[68px] ${studioMode ? 'text-[#C084FC]' : 'text-[#C7F36B]'}`}>
                  Ad Hook:
                </span>
                <span className={`line-clamp-2 italic ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>&ldquo;{adHook}&rdquo;</span>
              </div>
              <div className="flex items-start gap-2">
                <span className={`font-mono uppercase shrink-0 w-[68px] ${studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]'}`}>
                  Delivers:
                </span>
                <span className={`line-clamp-1 ${studioMode ? 'text-[#F8FAFC]' : 'text-[#F5F5F0]'}`}>
                  {deliverables.slice(0, 2).join(' · ')}
                </span>
              </div>
            </div>
          </div>

          {/* Card Footer Action */}
          <div
            className={`pt-3 border-t flex items-center justify-between text-xs font-semibold transition-colors ${
              studioMode
                ? 'border-white/10 text-[#94A3B8] group-hover:text-[#F8FAFC]'
                : 'border-[#2A332B] text-[#A0A89F] group-hover:text-[#F5F5F0]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Video className={`w-3.5 h-3.5 ${studioMode ? 'text-[#38BDF8]' : 'text-[#C7F36B]'}`} />
              <span>Watch Final Video &amp; Case Study</span>
            </span>
            <div
              className={`p-1.5 rounded border transition-all duration-200 ${
                studioMode
                  ? 'bg-white/[0.04] border-white/10 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-[#8B5CF6] group-hover:to-[#38BDF8] group-hover:text-white'
                  : 'bg-[#111514] border-[#2A332B] group-hover:border-[#C7F36B] group-hover:bg-[#C7F36B] group-hover:text-[#090A0B]'
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
