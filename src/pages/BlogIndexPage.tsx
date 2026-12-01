import React from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Calendar } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { BLOG_POSTS, getBlogPostPath } from '../data/blogPosts.ts';
import { ROUTE_SEO_CONFIG, navigateToPath } from '../lib/seo.ts';

interface BlogIndexPageProps {
  onOpenInquiry?: () => void;
}

export const BlogIndexPage: React.FC<BlogIndexPageProps> = ({ onOpenInquiry }) => {
  const seo = ROUTE_SEO_CONFIG['/blog'];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(path);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#090A0B]">
      {/* Page Hero */}
      <section className="pb-12 sm:pb-16 border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={
              seo?.breadcrumbs || [
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blog' },
              ]
            }
          />

          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7F36B] flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Studio Guides &amp; Playbooks</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#F5F5F0] tracking-tight leading-[1.08] [text-wrap:balance]">
              AI UGC &amp; Video Ad Insights
            </h1>

            <p className="text-sm sm:text-base text-[#A0A89F] leading-relaxed">
              Practical workflow breakdowns comparing AI UGC, traditional creator production, 3D CGI product ads, hook testing, and social platform AI disclosure policies for e-commerce and DTC brands.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-14 sm:py-16 bg-[#111514] border-b border-[#2A332B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {BLOG_POSTS.length === 0 ? (
            <div className="p-8 sm:p-10 rounded-2xl bg-[#171C19] border border-[#2A332B] text-center space-y-3">
              <h2 className="text-lg font-bold font-heading text-[#F5F5F0]">
                New Articles Coming Soon
              </h2>
              <p className="text-xs sm:text-sm text-[#A0A89F] max-w-lg mx-auto">
                Guides covering AI UGC workflows, hook testing, and CGI product advertising are being published here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BLOG_POSTS.map((post) => {
                const postPath = getBlogPostPath(post.slug);
                return (
                  <article
                    key={post.slug}
                    className="p-6 rounded-2xl bg-[#171C19] border border-[#2A332B] hover:border-[#C7F36B]/60 transition-colors flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#A0A89F]">
                        <span className="text-[#C7F36B] uppercase tracking-wider font-semibold">
                          {post.eyebrow || 'Creative Strategy'}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#C7F36B]" />
                          <time dateTime={post.publishedAt}>{post.publishedAt.slice(0, 10)}</time>
                        </span>
                      </div>

                      <h2 className="text-lg sm:text-xl font-extrabold font-heading text-[#F5F5F0] leading-snug">
                        <a
                          href={postPath}
                          onClick={(e) => handleLinkClick(e, postPath)}
                          className="hover:text-[#C7F36B] transition-colors"
                        >
                          {post.title}
                        </a>
                      </h2>

                      <p className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
                        {post.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#2A332B] flex items-center justify-between">
                      <a
                        href={postPath}
                        onClick={(e) => handleLinkClick(e, postPath)}
                        className="text-xs font-mono font-bold text-[#C7F36B] hover:underline underline-offset-4 inline-flex items-center gap-1.5"
                      >
                        <span>Read Article</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <span className="text-[11px] font-mono text-[#A0A89F]">
                        {post.faqs.length} FAQs
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pt-14 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#171C19] border border-[#C7F36B]/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-[#F5F5F0]">
                Need Done-for-You AI UGC or CGI Video Ads?
              </h2>
              <p className="text-xs sm:text-sm text-[#A0A89F] leading-relaxed">
                Explore transparent launch tiers starting at $25 or share your product URL to request a tailored batch.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/pricing"
                onClick={(e) => handleLinkClick(e, '/pricing')}
                className="px-5 py-3 text-xs font-bold font-heading uppercase tracking-wider text-[#F5F5F0] hover:text-[#C7F36B] bg-[#090A0B] border border-[#2A332B] hover:border-[#C7F36B]/50 rounded-md transition-colors"
              >
                View Pricing
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  if (onOpenInquiry) {
                    onOpenInquiry();
                  } else {
                    navigateToPath('/contact');
                  }
                }}
                className="px-6 py-3 text-xs font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all inline-flex items-center gap-2"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
