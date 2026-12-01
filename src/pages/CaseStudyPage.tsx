import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Film,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import {
  CASE_STUDIES,
  CaseStudyRecord,
} from '../data/caseStudiesData.ts';
import { ROUTE_SEO_CONFIG, navigateToPath } from '../lib/seo.ts';
import {
  getPresentationAspectRatio,
  normalizeAspectRatio,
} from '../lib/videoAspectRatios.ts';

interface CaseStudyPageProps {
  project: CaseStudyRecord;
  onOrderSimilar: (projectTitle: string) => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  project,
  onOrderSimilar,
}) => {
  const seo = ROUTE_SEO_CONFIG[project.path];
  const brandDisplayName = (project.brand_name || '').trim();
  const statusLabel = brandDisplayName ? 'Client Project' : 'Concept Project';

  const resolvedRatio = normalizeAspectRatio(
    project.aspect_ratio,
    project.video_width,
    project.video_height
  );
  const cssAspectRatio = getPresentationAspectRatio(
    resolvedRatio,
    project.video_width,
    project.video_height
  );

  const relatedStudies = useMemo(() => {
    const others = CASE_STUDIES.filter((cs) => cs.slug !== project.slug);
    const sameCategory = others.filter((cs) => cs.category === project.category);
    const remaining = others.filter((cs) => cs.category !== project.category);
    return [...sameCategory, ...remaining].slice(0, 3);
  }, [project.slug, project.category]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(path);
  };

  const breadcrumbs = seo?.breadcrumbs || [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: project.breadcrumbLabel || project.title, path: project.path },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#090A0B]">
      {/* Case Study Hero Header */}
      <section className="pb-12 sm:pb-16 border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mb-6">
            <a
              href="/portfolio"
              onClick={(e) => handleLinkClick(e, '/portfolio')}
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#A0A89F] hover:text-[#C7F36B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Video Player Stage */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md rounded-2xl bg-[#111514] border border-[#2A332B] p-3 sm:p-4 shadow-2xl">
                <div
                  style={{ aspectRatio: cssAspectRatio }}
                  className="w-full max-h-[540px] mx-auto rounded-xl overflow-hidden bg-black border border-white/10 flex items-center justify-center"
                >
                  <video
                    src={project.video_url}
                    poster={project.thumbnail_url}
                    controls
                    preload="none"
                    playsInline
                    className="w-full h-full object-contain"
                  >
                    Your browser does not support HTML5 video playback.
                  </video>
                </div>

                <div className="pt-3 mt-3 border-t border-[#2A332B] flex items-center justify-between text-[11px] font-mono text-[#A0A89F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#C7F36B]" />
                    <span>{project.duration}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5 text-[#C7F36B]" />
                    <span>{resolvedRatio} Aspect Ratio</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Strictly One H1 + Origin Label + 2-3 Sentence Factual Summary + Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                <span
                  className={`px-3 py-1 rounded uppercase tracking-wider font-bold ${
                    brandDisplayName
                      ? 'bg-[#C7F36B] text-[#090A0B]'
                      : 'bg-[#171C19] text-[#C7F36B] border border-[#C7F36B]/40'
                  }`}
                >
                  {statusLabel}
                </span>
                <span className="px-3 py-1 rounded bg-[#171C19] border border-[#2A332B] text-[#F5F5F0]">
                  {project.category}
                </span>
                {brandDisplayName && (
                  <span className="px-3 py-1 rounded bg-[#171C19] border border-[#2A332B] text-[#F5F5F0]">
                    {brandDisplayName}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold font-heading text-[#F5F5F0] tracking-tight leading-[1.12] [text-wrap:balance]">
                {project.title}
              </h1>

              <p className="text-sm sm:text-base text-[#A0A89F] leading-relaxed">
                {project.summary}
              </p>

              {/* Action CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="/contact"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onOrderSimilar(project.title);
                  }}
                  className="px-6 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all shadow-lg shadow-[#C7F36B]/20 flex items-center justify-center gap-2"
                >
                  <span>Order a Similar Video</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="/portfolio"
                  onClick={(e) => handleLinkClick(e, '/portfolio')}
                  className="px-6 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#F5F5F0] hover:text-[#C7F36B] bg-[#171C19] border border-[#2A332B] hover:border-[#C7F36B]/50 rounded-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Browse All Projects</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Case Study Breakdown */}
      <section className="py-14 sm:py-16 bg-[#111514] border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block mb-2">
              Creative Breakdown
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
              Audience, Creative Concept, Hook &amp; Deliverables
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="p-6 rounded-2xl bg-[#171C19] border border-[#2A332B] space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C7F36B] font-bold">
                <Users className="w-4 h-4" />
                <h3>Target Audience</h3>
              </div>
              <p className="text-sm text-[#F5F5F0] leading-relaxed">
                {project.targetAudience}
              </p>
            </article>

            <article className="p-6 rounded-2xl bg-[#171C19] border border-[#2A332B] space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C7F36B] font-bold">
                <Target className="w-4 h-4" />
                <h3>Ad Hook</h3>
              </div>
              <p className="text-sm text-[#F5F5F0] leading-relaxed italic">
                &ldquo;{project.advertisingHook}&rdquo;
              </p>
            </article>

            <article className="p-6 rounded-2xl bg-[#171C19] border border-[#2A332B] space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C7F36B] font-bold">
                <Sparkles className="w-4 h-4" />
                <h3>Creative Concept</h3>
              </div>
              <p className="text-sm text-[#A0A89F] leading-relaxed">
                {project.creativeConcept}
              </p>
            </article>

            <article className="p-6 rounded-2xl bg-[#171C19] border border-[#2A332B] space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C7F36B] font-bold">
                <Film className="w-4 h-4" />
                <h3>Deliverables</h3>
              </div>
              <ul className="space-y-2 text-sm text-[#F5F5F0]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C7F36B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* More Case Studies + Contact CTA */}
      <section className="pt-14 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {relatedStudies.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg sm:text-xl font-extrabold font-heading text-[#F5F5F0]">
                  More Portfolio Case Studies
                </h2>
                <a
                  href="/portfolio"
                  onClick={(e) => handleLinkClick(e, '/portfolio')}
                  className="text-xs font-mono font-bold text-[#C7F36B] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  <span>View All</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedStudies.map((rel) => (
                  <a
                    key={rel.slug}
                    href={rel.path}
                    onClick={(e) => handleLinkClick(e, rel.path)}
                    className="p-5 rounded-xl bg-[#171C19] border border-[#2A332B] hover:border-[#C7F36B]/60 transition-colors group flex flex-col justify-between gap-3"
                  >
                    <div>
                      <span className="text-[11px] font-mono text-[#C7F36B] uppercase tracking-wider block mb-1">
                        {rel.category} · {rel.duration}
                      </span>
                      <h3 className="text-sm font-bold font-heading text-[#F5F5F0] group-hover:text-[#C7F36B] transition-colors line-clamp-2">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-[#A0A89F] group-hover:text-[#C7F36B] inline-flex items-center gap-1">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="p-8 sm:p-10 rounded-2xl bg-[#171C19] border border-[#C7F36B]/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-[#F5F5F0]">
                Want a Custom Video Ad Like This?
              </h2>
              <p className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
                Share your product URL and target platform to receive a custom AI UGC or 3D CGI video ad quote—introductory packages start at $25 with first delivery within 24–48 hours.
              </p>
            </div>

            <a
              href="/contact"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onOrderSimilar(project.title);
              }}
              className="px-6 py-3.5 text-xs sm:text-sm font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all shadow-md flex items-center gap-2 shrink-0"
            >
              <span>Start a Project Brief</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
