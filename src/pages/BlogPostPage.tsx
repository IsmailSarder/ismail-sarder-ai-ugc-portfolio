import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ShieldAlert,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { BlogPost, getBlogPostPath } from '../data/blogPosts.ts';
import { ROUTE_SEO_CONFIG, navigateToPath } from '../lib/seo.ts';

interface BlogPostPageProps {
  post: BlogPost;
  onOpenInquiry?: (serviceName?: string) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, onOpenInquiry }) => {
  const postPath = getBlogPostPath(post.slug);
  const seo = ROUTE_SEO_CONFIG[postPath];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(path);
  };

  const breadcrumbs = seo?.breadcrumbs || [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: postPath },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#090A0B]">
      {/* Article Header */}
      <section className="pb-10 sm:pb-12 border-b border-[#2A332B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mb-6">
            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#A0A89F] hover:text-[#C7F36B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Blog</span>
            </a>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#A0A89F]">
              <span className="text-[#C7F36B] uppercase tracking-wider font-semibold">
                {post.eyebrow || 'Creative Workflow Guide'}
              </span>
              <span aria-hidden="true" className="text-[#2A332B]">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#C7F36B]" />
                <span>
                  Published <time dateTime={post.publishedAt}>{post.publishedAt.slice(0, 10)}</time>
                </span>
              </span>
              {post.updatedAt !== post.publishedAt && (
                <>
                  <span aria-hidden="true" className="text-[#2A332B]">·</span>
                  <span>
                    Updated <time dateTime={post.updatedAt}>{post.updatedAt.slice(0, 10)}</time>
                  </span>
                </>
              )}
              <span aria-hidden="true" className="text-[#2A332B]">·</span>
              <span>By Ismail Sarder</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-heading text-[#F5F5F0] tracking-tight leading-[1.1] [text-wrap:balance]">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-[#F5F5F0]/90 leading-relaxed pt-1">
              {post.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 sm:py-16 bg-[#111514] border-b border-[#2A332B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
                {section.heading}
              </h2>

              {section.paragraphs.map((para) => (
                <p
                  key={para.slice(0, 40)}
                  className="text-sm sm:text-base text-[#A0A89F] leading-relaxed"
                >
                  {para}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pl-1 pt-1">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet.slice(0, 36)}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#F5F5F0]/90 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#C7F36B] mt-2.5 shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="overflow-x-auto rounded-2xl border border-[#2A332B] bg-[#171C19] mt-4">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-[#2A332B] bg-[#090A0B]/60 text-[11px] font-mono uppercase tracking-wider text-[#C7F36B]">
                        {section.table.headers.map((header) => (
                          <th key={header} className="py-3.5 px-4">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2A332B]/70 text-xs sm:text-sm">
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, cellIdx) => (
                            <td
                              key={`${row[0]}-${cellIdx}`}
                              className={`py-3.5 px-4 ${
                                cellIdx === 0
                                  ? 'font-semibold text-[#F5F5F0]'
                                  : cellIdx === 1
                                  ? 'text-[#F5F5F0]'
                                  : 'text-[#A0A89F]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.callout && (
                <div className="p-5 rounded-xl bg-[#171C19] border border-[#C7F36B]/30 flex items-start gap-3 mt-4">
                  <ShieldAlert className="w-5 h-5 text-[#C7F36B] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
                    <strong className="text-[#F5F5F0]">{section.callout.title}:</strong>{' '}
                    {section.callout.text}
                  </div>
                </div>
              )}

              {section.links && section.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {section.links.map((link) => (
                    <a
                      key={link.path}
                      href={link.path}
                      onClick={(e) => handleLinkClick(e, link.path)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#C7F36B] hover:underline"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Post FAQs */}
      {post.faqs.length > 0 && (
        <section className="py-14 sm:py-18 bg-[#090A0B] border-b border-[#2A332B]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] block mb-2">
                Questions &amp; Answers
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F5F5F0] tracking-tight">
                FREQUENTLY ASKED QUESTIONS
              </h2>
            </div>

            <div className="space-y-3">
              {post.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                const buttonId = `blog-faq-btn-${idx}`;
                const panelId = `blog-faq-panel-${idx}`;
                return (
                  <div
                    key={faq.question}
                    className="bg-[#171C19] border border-[#2A332B] rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      id={buttonId}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <h3 className="text-sm sm:text-base font-bold font-heading text-[#F5F5F0]">
                        {faq.question}
                      </h3>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C7F36B] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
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
                        <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-[#A0A89F] leading-relaxed border-t border-[#2A332B]/70 pt-3">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related Links & CTA */}
      <section className="pt-14 sm:pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {post.relatedLinks && post.relatedLinks.length > 0 && (
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold font-heading text-[#F5F5F0] mb-5">
                Explore Next
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {post.relatedLinks.map((rel) => (
                  <a
                    key={rel.path}
                    href={rel.path}
                    onClick={(e) => handleLinkClick(e, rel.path)}
                    className="p-5 rounded-xl bg-[#171C19] border border-[#2A332B] hover:border-[#C7F36B]/60 transition-colors group flex items-start justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-sm font-bold font-heading text-[#F5F5F0] group-hover:text-[#C7F36B] transition-colors">
                        {rel.label}
                      </h3>
                      <p className="text-xs text-[#A0A89F] mt-1">{rel.summary}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#C7F36B] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="p-8 sm:p-10 rounded-2xl bg-[#171C19] border border-[#C7F36B]/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-[#F5F5F0]">
                Ready to Test AI UGC Video Ads for Your Brand?
              </h2>
              <p className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
                Send your product URL and photos to start an introductory $25 AI UGC test or multi-hook package.
              </p>
            </div>

            <a
              href="/contact"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                if (onOpenInquiry) {
                  onOpenInquiry('AI UGC Video Ads');
                } else {
                  navigateToPath('/contact');
                }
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
