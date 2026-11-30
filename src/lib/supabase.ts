import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  isValidEmail,
  sanitizeHttpUrl,
  sanitizeText,
} from './security.ts';

// Resolve configuration strictly from environment variables / verified studio project config
export const DEFAULT_SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://ogzrhiwvgahjnazeuxmg.supabase.co';

export const DEFAULT_SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_EzrsAx5vS0gkTPXTNzW-NA_hFVil_pw';

export const activeSupabaseUrl: string = DEFAULT_SUPABASE_URL;
export const activeSupabaseAnonKey: string = DEFAULT_SUPABASE_KEY;
export const SUPABASE_URL = activeSupabaseUrl;
export const SUPABASE_PUBLISHABLE_KEY = activeSupabaseAnonKey;

// Purge any legacy client-side credential overrides or cached inquiry PII on browser boot
if (typeof window !== 'undefined') {
  try {
    localStorage.removeItem('supabase_project_url');
    localStorage.removeItem('supabase_anon_key');
    localStorage.removeItem('local_project_inquiries');
  } catch {
    // Ignore storage access errors
  }
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    activeSupabaseUrl &&
    activeSupabaseAnonKey &&
    !activeSupabaseUrl.includes('placeholder') &&
    activeSupabaseUrl.startsWith('https://')
  );
}

export function createSupabaseClient(url = activeSupabaseUrl, key = activeSupabaseAnonKey): SupabaseClient {
  return createClient(url, key, {
    auth: {
      flowType: 'pkce',
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

export const supabase: SupabaseClient = createSupabaseClient();

// Storage Buckets & Table Constants
export const BUCKET_VIDEOS = 'portfolio-videos';
export const BUCKET_THUMBNAILS = 'portfolio-thumbnails';
export const BUCKET_PROFILE_IMAGES = 'profile-images';
export const TABLE_PROJECTS = 'portfolio_projects';
export const TABLE_INQUIRIES = 'project_inquiries';
export const TABLE_INQUIRIES_LEGACY = 'inquiries';
export const TABLE_PROFILE_SETTINGS = 'profile_settings';

export const STORAGE_BUCKETS = {
  VIDEOS: BUCKET_VIDEOS,
  THUMBNAILS: BUCKET_THUMBNAILS,
  PROFILE_IMAGES: BUCKET_PROFILE_IMAGES,
} as const;

export type ProjectCategory =
  | 'Beauty & Skincare'
  | 'Fashion'
  | 'Fashion & Lifestyle'
  | 'Gadgets & Technology'
  | 'Product Demonstration'
  | 'AI UGC'
  | 'AI UGC Ads'
  | 'AI Video Ads'
  | 'CGI Commercials'
  | 'CGI Product Ads'
  | 'Product Commercials'
  | '3D Product Animation'
  | 'Product Demonstrations'
  | 'AI UGC Creator Videos';

export interface SupabaseProject {
  id: string;
  created_at?: string;
  updated_at?: string;
  title: string;
  description: string;
  category: ProjectCategory;
  brand_name?: string;
  video_url: string;
  video_path?: string;
  thumbnail_url: string;
  thumbnail_path?: string;
  is_featured: boolean;
  is_published: boolean;
  display_order?: number;
  duration?: string;
  format?: string;
  hook?: string;
  angle?: string;
  aspect_ratio?: string;
  video_width?: number;
  video_height?: number;
  video_mime_type?: string;
}

export type PortfolioProject = SupabaseProject;

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  brandName: string;
  brand_name?: string;
  websiteUrl?: string;
  website_url?: string;
  industry: string;
  budget: string;
  selectedPackage?: string;
  selected_package?: string;
  videoCount?: string;
  video_count?: string;
  timeline?: string;
  selectedServices?: string[];
  selected_services?: string[];
  message: string;
  created_at: string;
  createdAt?: string;
  status?: string;
  is_read?: boolean;
}

export type Inquiry = StoredInquiry;

/**
 * Submit client inquiry to Supabase ('project_inquiries' primary, 'inquiries' legacy fallback)
 * Never fakes database success if Supabase rejects or fails to persist.
 */
export async function submitProjectInquiry(inquiryData: {
  name: string;
  email: string;
  brandName: string;
  websiteUrl?: string;
  industry: string;
  budget: string;
  selectedPackage?: string;
  videoCount?: string;
  timeline?: string;
  selectedServices: string[];
  message: string;
}): Promise<{
  success: boolean;
  syncedWithSupabase: boolean;
  id?: string;
  errorMessage?: string;
}> {
  const cleanName = sanitizeText(inquiryData.name, 120);
  const cleanEmail = sanitizeText(inquiryData.email, 254).toLowerCase();
  const cleanBrand = sanitizeText(inquiryData.brandName, 140);
  const cleanIndustry = sanitizeText(inquiryData.industry, 100);
  const cleanBudget = sanitizeText(inquiryData.budget, 100);
  const cleanPackage = sanitizeText(inquiryData.selectedPackage || '', 120);
  const cleanVideoCount = sanitizeText(inquiryData.videoCount || '', 60);
  const cleanTimeline = sanitizeText(inquiryData.timeline || '', 80);
  const cleanMessage = sanitizeText(inquiryData.message, 4000);
  const cleanServices = (Array.isArray(inquiryData.selectedServices) ? inquiryData.selectedServices : [])
    .map((s) => sanitizeText(s, 100))
    .filter(Boolean)
    .slice(0, 12);

  if (!cleanName || !cleanBrand || !cleanMessage) {
    return {
      success: false,
      syncedWithSupabase: false,
      errorMessage: 'Please provide your name, brand name, and project brief.',
    };
  }

  if (!isValidEmail(cleanEmail)) {
    return {
      success: false,
      syncedWithSupabase: false,
      errorMessage: 'Please enter a valid business email address.',
    };
  }

  const rawWebsite = sanitizeText(inquiryData.websiteUrl || '', 500);
  let cleanWebsiteUrl = '';
  if (rawWebsite) {
    const candidate = /^https?:\/\//i.test(rawWebsite) ? rawWebsite : `https://${rawWebsite}`;
    const safeSite = sanitizeHttpUrl(candidate);
    if (!safeSite) {
      return {
        success: false,
        syncedWithSupabase: false,
        errorMessage: 'Please enter a valid http:// or https:// website URL.',
      };
    }
    cleanWebsiteUrl = safeSite;
  }

  const structuredPrefix = [
    cleanPackage ? `Package: ${cleanPackage}` : '',
    cleanVideoCount ? `Videos: ${cleanVideoCount}` : '',
    cleanTimeline ? `Timeline: ${cleanTimeline}` : '',
    cleanBudget ? `Budget: ${cleanBudget}` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  const enrichedMessage = structuredPrefix
    ? `[${structuredPrefix}]\n\n${cleanMessage}`
    : cleanMessage;

  const inquiryId =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `inq_${Date.now()}`;

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      syncedWithSupabase: false,
      errorMessage:
        'Database connection is not configured. Please send your brief directly via WhatsApp or email.',
    };
  }

  try {
    const fullRow = {
      name: cleanName,
      email: cleanEmail,
      brand_name: cleanBrand,
      website_url: cleanWebsiteUrl,
      industry: cleanIndustry || 'Other / Brand',
      budget: cleanBudget,
      selected_package: cleanPackage,
      video_count: cleanVideoCount,
      timeline: cleanTimeline,
      selected_services: cleanServices,
      message: enrichedMessage,
      status: 'new',
    };

    const primaryAttempt = await supabase.from(TABLE_INQUIRIES).insert([fullRow]);
    if (!primaryAttempt.error) {
      return { success: true, syncedWithSupabase: true, id: inquiryId };
    }

    const msg = primaryAttempt.error.message || '';
    if (msg.includes('column') || msg.includes('schema cache') || primaryAttempt.error.code === 'PGRST204') {
      const coreAttempt = await supabase.from(TABLE_INQUIRIES).insert([
        {
          name: cleanName,
          email: cleanEmail,
          brand_name: cleanBrand,
          website_url: cleanWebsiteUrl,
          industry: cleanIndustry || 'Other / Brand',
          budget: cleanBudget,
          selected_services: cleanServices,
          message: enrichedMessage,
          status: 'new',
        },
      ]);
      if (!coreAttempt.error) {
        return { success: true, syncedWithSupabase: true, id: inquiryId };
      }
    }

    const legacyAttempt = await supabase.from(TABLE_INQUIRIES_LEGACY).insert([
      {
        name: cleanName,
        email: cleanEmail,
        brand_name: cleanBrand,
        website_url: cleanWebsiteUrl,
        industry: cleanIndustry || 'Other / Brand',
        budget: cleanBudget,
        selected_services: cleanServices,
        message: enrichedMessage,
        is_read: false,
      },
    ]);
    if (!legacyAttempt.error) {
      return { success: true, syncedWithSupabase: true, id: inquiryId };
    }

    const detailedError =
      primaryAttempt.error.message ||
      legacyAttempt.error.message ||
      'Unable to save your inquiry to the database.';
    return {
      success: false,
      syncedWithSupabase: false,
      errorMessage: detailedError,
    };
  } catch (err) {
    const detailedError =
      err instanceof Error ? err.message : 'Network error while submitting your inquiry.';
    return {
      success: false,
      syncedWithSupabase: false,
      errorMessage: detailedError,
    };
  }
}

/**
 * Fetch inquiries for authenticated admin inspection
 */
export async function fetchRecentInquiries(): Promise<{
  inquiries: StoredInquiry[];
  source: 'supabase' | 'local';
}> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from(TABLE_INQUIRIES)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(30);

      if (!error && data) {
        const formatted: StoredInquiry[] = data.map((d: any) => ({
          id: d.id,
          name: d.name,
          email: d.email,
          brandName: d.brand_name || d.brandName || '',
          brand_name: d.brand_name || d.brandName || '',
          websiteUrl: d.website_url || d.websiteUrl || '',
          website_url: d.website_url || d.websiteUrl || '',
          industry: d.industry || 'Skincare & Beauty',
          budget: d.budget || '',
          selectedPackage: d.selected_package || d.selectedPackage || '',
          selected_package: d.selected_package || d.selectedPackage || '',
          videoCount: d.video_count || d.videoCount || '',
          video_count: d.video_count || d.videoCount || '',
          timeline: d.timeline || '',
          selectedServices: d.selected_services || d.selectedServices || [],
          selected_services: d.selected_services || d.selectedServices || [],
          message: d.message || '',
          created_at: d.created_at || new Date().toISOString(),
          status: d.status || 'new',
          is_read: typeof d.is_read === 'boolean' ? d.is_read : d.status === 'read',
        }));
        return { inquiries: formatted, source: 'supabase' };
      }
    } catch (e) {
      console.warn('Supabase inquiry fetch note:', e);
    }
  }

  return { inquiries: [], source: 'local' };
}

export { SUPABASE_SETUP_SQL } from './schemaSql.ts';
