/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { IntroVideoSection } from './components/IntroVideoSection.tsx';
import { Portfolio, PortfolioRef } from './components/Portfolio.tsx';
import { CgiPortfolio } from './components/CgiPortfolio.tsx';
import { Services } from './components/Services.tsx';
import { Pricing } from './components/Pricing.tsx';
import { About } from './components/About.tsx';
import { Process } from './components/Process.tsx';
import { WhatClientsReceive } from './components/WhatClientsReceive.tsx';
import { FAQ, HOMEPAGE_FAQS } from './components/FAQ.tsx';
import { SpecializedPagesHub } from './components/SpecializedPagesHub.tsx';
import { Contact, ContactRef } from './components/Contact.tsx';
import { Footer } from './components/Footer.tsx';
import { WhatsAppButton } from './components/WhatsAppButton.tsx';
import { AuthProvider, useAuth } from './context/AuthContext.tsx';
import { ProfileProvider } from './context/ProfileContext.tsx';
import {
  applyRouteSeo,
  isKnownRoute,
  navigateToPath,
  normalizePathname,
} from './lib/seo.ts';
import type { SupabaseProject } from './lib/supabase.ts';
import { portfolioService } from './lib/portfolioService.ts';
import { introVideoService, IntroVideoSettings } from './services/introVideoService.ts';
import { SERVICE_LANDING_PAGES } from './data/landingPagesData.ts';
import { ServiceLandingPage } from './pages/ServiceLandingPage.tsx';
import { PortfolioPage } from './pages/PortfolioPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { PricingPage, PRICING_FAQS } from './pages/PricingPage.tsx';
import { ShopifyAdsPage, SHOPIFY_ADS_FAQS } from './pages/ShopifyAdsPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { CaseStudyPage } from './pages/CaseStudyPage.tsx';
import { BlogIndexPage } from './pages/BlogIndexPage.tsx';
import { BlogPostPage } from './pages/BlogPostPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import {
  getCaseStudyByPath,
  mergeCaseStudyWithLiveProject,
} from './data/caseStudiesData.ts';
import { getBlogPostByPath } from './data/blogPosts.ts';

// Code-split admin portal so public visitors never download dashboard/auth bundles
const AdminDashboard = lazy(() =>
  import('./admin/AdminDashboard.tsx').then((m) => ({ default: m.AdminDashboard }))
);
const AdminLogin = lazy(() =>
  import('./admin/AdminLogin.tsx').then((m) => ({ default: m.AdminLogin }))
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[60vh] bg-[#090A0B] flex items-center justify-center pt-24">
      <div className="w-7 h-7 border-2 border-[#C7F36B] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

interface AppProps {
  initialPath?: string;
  initialIntroVideo?: IntroVideoSettings | null;
  initialProjects?: SupabaseProject[];
}

function MainApp({ initialPath, initialIntroVideo, initialProjects }: AppProps) {
  const contactRef = useRef<ContactRef>(null);
  const portfolioRef = useRef<PortfolioRef>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [pendingService, setPendingService] = useState<string | undefined>(undefined);
  const [seoProjects, setSeoProjects] = useState<SupabaseProject[] | undefined>(initialProjects);
  const [seoIntroVideo, setSeoIntroVideo] = useState<IntroVideoSettings | null>(
    initialIntroVideo ?? null
  );
  const [currentPath, setCurrentPath] = useState<string>(() =>
    initialPath
      ? normalizePathname(initialPath)
      : typeof window !== 'undefined'
      ? normalizePathname(window.location.pathname)
      : '/'
  );
  const isAdminRoute = isAdminOpen || currentPath === '/admin' || currentPath.startsWith('/admin/');

  // Listen to browser navigation & custom SPA navigation events
  useEffect(() => {
    const syncPath = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };

    const handleCustomNavigate = (e: Event) => {
      const detail = (e as CustomEvent<{ path?: string }>).detail;
      if (detail?.path) {
        setCurrentPath(normalizePathname(detail.path));
      } else {
        syncPath();
      }
    };

    window.addEventListener('popstate', syncPath);
    window.addEventListener('app:navigate', handleCustomNavigate);
    return () => {
      window.removeEventListener('popstate', syncPath);
      window.removeEventListener('app:navigate', handleCustomNavigate);
    };
  }, []);

  // Fetch published Supabase projects & intro video once (or after admin update) for live VideoObject schema
  useEffect(() => {
    let active = true;
    Promise.all([
      portfolioService.getPublishedProjects().catch(() => ({ data: [], isFromDatabase: false })),
      introVideoService.getIntroVideoSettings().catch(() => null),
    ]).then(([projRes, introRes]) => {
      if (!active) return;
      if (projRes?.data && projRes.data.length > 0) {
        setSeoProjects(projRes.data);
      }
      if (introRes) {
        setSeoIntroVideo(introRes);
      }
    });
    return () => {
      active = false;
    };
  }, [refreshTrigger]);

  // Apply SEO metadata, canonical URL, Open Graph, Twitter Card & dynamic Schema.org JSON-LD per route
  useEffect(() => {
    const serviceData = SERVICE_LANDING_PAGES[currentPath];
    const matchedBlogPostForSeo = getBlogPostByPath(currentPath);
    const faqs = serviceData
      ? serviceData.faqs
      : matchedBlogPostForSeo
      ? matchedBlogPostForSeo.faqs
      : currentPath === '/'
      ? HOMEPAGE_FAQS
      : currentPath === '/pricing'
      ? PRICING_FAQS
      : currentPath === '/ai-ugc-ads-for-shopify'
      ? SHOPIFY_ADS_FAQS
      : undefined;
    applyRouteSeo(currentPath, {
      faqs,
      projects: seoProjects,
      introVideo: seoIntroVideo,
    });
  }, [currentPath, seoProjects, seoIntroVideo]);

  // Handle initial hash scrolling when landing on /#section
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash;
    if (hash && hash !== '#admin') {
      const targetId = hash.replace(/^#/, '');
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [currentPath]);

  // Check URL hash for direct #admin access
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleOpenInquiry = (serviceName?: string) => {
    if (serviceName) {
      setPendingService(serviceName);
    }
    if (currentPath !== '/' && currentPath !== '/contact') {
      navigateToPath('/contact');
      setTimeout(() => {
        if (serviceName && contactRef.current) {
          contactRef.current.setService(serviceName);
        }
      }, 150);
      return;
    }

    if (serviceName && contactRef.current) {
      contactRef.current.setService(serviceName);
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOpenInquiryWithPackage = (
    packageName: string,
    isNegotiation?: boolean,
    serviceName?: string
  ) => {
    if (serviceName) {
      setPendingService(serviceName);
    }
    if (currentPath !== '/' && currentPath !== '/contact') {
      navigateToPath('/contact');
      setTimeout(() => {
        contactRef.current?.setPackageInterest(packageName, isNegotiation, serviceName);
      }, 150);
      return;
    }
    if (contactRef.current) {
      contactRef.current.setPackageInterest(packageName, isNegotiation, serviceName);
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOpenInquiryWithProject = (projectTitle: string) => {
    if (currentPath !== '/' && currentPath !== '/contact') {
      navigateToPath('/contact');
      setTimeout(() => {
        contactRef.current?.setProjectInterest(projectTitle);
      }, 180);
      return;
    }
    if (contactRef.current) {
      contactRef.current.setProjectInterest(projectTitle);
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOpenAdmin = () => {
    window.location.hash = 'admin';
    setIsAdminOpen(true);
  };

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      history.pushState(null, '', window.location.pathname === '/admin' ? '/' : window.location.pathname);
    }
    if (currentPath === '/admin' || currentPath.startsWith('/admin/')) {
      navigateToPath('/');
    }
    setRefreshTrigger((prev) => prev + 1);
  };

  if (isAdminRoute) {
    if (authLoading) {
      return (
        <div className="min-h-screen bg-[#090A0B] flex items-center justify-center">
          <div className="w-7 h-7 border-2 border-[#C7F36B] border-t-transparent rounded-full animate-spin" />
        </div>
      );
    }

    return (
      <Suspense fallback={<RouteLoadingFallback />}>
        {isAdmin && user ? (
          <AdminDashboard onBackToHome={handleCloseAdmin} />
        ) : (
          <AdminLogin onBackToHome={handleCloseAdmin} />
        )}
      </Suspense>
    );
  }

  const servicePageContent = SERVICE_LANDING_PAGES[currentPath];
  const matchedCaseStudyBase = getCaseStudyByPath(currentPath);
  const matchedCaseStudy = matchedCaseStudyBase
    ? mergeCaseStudyWithLiveProject(matchedCaseStudyBase, seoProjects)
    : undefined;
  const matchedBlogPost = getBlogPostByPath(currentPath);
  const known = isKnownRoute(currentPath);
  const isHome = currentPath === '/';

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isHome
          ? 'bg-[#050508] text-[#F8FAFC] selection:bg-[#8B5CF6] selection:text-white'
          : 'bg-[#090A0B] text-[#F5F5F0] selection:bg-[#C7F36B] selection:text-[#090A0B]'
      }`}
    >
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className={`sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:font-bold focus:rounded-md ${
          isHome
            ? 'focus:bg-gradient-to-r focus:from-[#8B5CF6] focus:to-[#38BDF8] focus:text-white'
            : 'focus:bg-[#C7F36B] focus:text-[#090A0B]'
        }`}
      >
        Skip to main content
      </a>

      {/* Sticky Header Navigation */}
      <Navbar
        currentPath={currentPath}
        onOpenInquiry={() => handleOpenInquiry()}
        onOpenAdmin={isAdmin ? handleOpenAdmin : undefined}
        studioMode={isHome}
      />

      {/* Route View Switcher */}
      <main id="main-content" className="flex-1">
        {isHome ? (
          <>
            <Hero
              onOpenInquiry={() => handleOpenInquiry()}
              initialProjects={seoProjects}
            />
            <IntroVideoSection
              refreshTrigger={refreshTrigger}
              initialSettings={seoIntroVideo}
            />
            <Services onSelectService={(srv) => handleOpenInquiry(srv)} />
            <Portfolio
              ref={portfolioRef}
              onOpenInquiryWithProject={handleOpenInquiryWithProject}
              refreshTrigger={refreshTrigger}
              studioMode={true}
              initialProjects={seoProjects}
            />
            <CgiPortfolio
              onOpenInquiryWithProject={handleOpenInquiryWithProject}
              onSelectService={(srv) => handleOpenInquiry(srv)}
              refreshTrigger={refreshTrigger}
              studioMode={true}
              initialProjects={seoProjects}
            />
            <Pricing onSelectPackage={handleOpenInquiryWithPackage} studioMode={true} />
            <About onOpenInquiry={() => handleOpenInquiry()} studioMode={true} />
            <Process />
            <WhatClientsReceive onOpenInquiry={() => handleOpenInquiry()} studioMode={true} />
            <FAQ onOpenInquiry={() => handleOpenInquiry()} />
            <SpecializedPagesHub />
            <Contact ref={contactRef} initialService={pendingService} studioMode={true} />
          </>
        ) : servicePageContent ? (
          <ServiceLandingPage
            content={servicePageContent}
            onBookService={(srv) => handleOpenInquiry(srv)}
            refreshTrigger={refreshTrigger}
          />
        ) : currentPath === '/portfolio' ? (
          <PortfolioPage
            onOpenInquiryWithProject={handleOpenInquiryWithProject}
            onSelectService={(srv) => handleOpenInquiry(srv)}
            refreshTrigger={refreshTrigger}
            initialProjects={seoProjects}
          />
        ) : matchedCaseStudy ? (
          <CaseStudyPage
            project={matchedCaseStudy}
            onOrderSimilar={handleOpenInquiryWithProject}
          />
        ) : currentPath === '/blog' ? (
          <BlogIndexPage onOpenInquiry={() => handleOpenInquiry()} />
        ) : matchedBlogPost ? (
          <BlogPostPage
            post={matchedBlogPost}
            onOpenInquiry={(srv) => handleOpenInquiry(srv)}
          />
        ) : currentPath === '/about' ? (
          <AboutPage onOpenInquiry={() => handleOpenInquiry()} />
        ) : currentPath === '/pricing' ? (
          <PricingPage onSelectPackage={handleOpenInquiryWithPackage} />
        ) : currentPath === '/ai-ugc-ads-for-shopify' ? (
          <ShopifyAdsPage onBookService={(srv) => handleOpenInquiry(srv)} />
        ) : currentPath === '/contact' ? (
          <ContactPage
            contactRef={contactRef}
            initialService={pendingService}
            onSelectPackage={handleOpenInquiryWithPackage}
          />
        ) : !known ? (
          <NotFoundPage />
        ) : null}
      </main>

      {/* Floating Direct WhatsApp Action */}
      <WhatsAppButton studioMode={isHome} />

      {/* Footer with Internal SEO Links & Admin Portal trigger */}
      <Footer onOpenAdmin={isAdmin ? handleOpenAdmin : undefined} studioMode={isHome} />
    </div>
  );
}

export default function App({
  initialPath,
  initialIntroVideo,
  initialProjects,
}: AppProps = {}) {
  return (
    <AuthProvider>
      <ProfileProvider>
        <MainApp
          initialPath={initialPath}
          initialIntroVideo={initialIntroVideo}
          initialProjects={initialProjects}
        />
      </ProfileProvider>
    </AuthProvider>
  );
}
