import type { SupabaseProject } from '../lib/supabase.ts';

export function slugifyProjectTitle(title: string): string {
  return title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getCaseStudyPath(title: string): string {
  return `/portfolio/${slugifyProjectTitle(title)}`;
}

export interface CaseStudyRecord {
  id: string;
  slug: string;
  path: string;
  title: string;
  breadcrumbLabel: string;
  seoTitle: string;
  seoSummary: string;
  seoDescription: string;
  category: string;
  brand_name: string;
  duration: string;
  aspect_ratio: '9:16' | '16:9';
  video_width: number;
  video_height: number;
  video_url: string;
  thumbnail_url: string;
  created_at: string;
  summary: string;
  targetAudience: string;
  creativeConcept: string;
  hook: string;
  deliverables: string[];
}

export function buildCaseStudySeoDescription(params: {
  brand_name?: string;
  duration: string;
  seoSummary: string;
}): string {
  const statusLabel = (params.brand_name || '').trim() ? 'Client Project' : 'Concept Project';
  const durationText = (params.duration || '0:30').trim();
  const raw = `${statusLabel} (${durationText}): ${params.seoSummary.trim()}`;
  if (raw.length <= 155) return raw;
  return `${raw.slice(0, 152).replace(/\s+\S*$/, '')}...`;
}

type CaseStudySeed = Omit<CaseStudyRecord, 'seoDescription'>;

const CASE_STUDY_SEEDS: CaseStudySeed[] = [
  // Batch 1 (Projects 1–4)
  {
    id: '32b25b81-75d4-4ebe-8cfd-b1250ea413d9',
    slug: 'nutrix-pro-premium-ai-ugc-fitness-advertisement',
    path: '/portfolio/nutrix-pro-premium-ai-ugc-fitness-advertisement',
    title: 'NUTRIX PRO – Premium AI UGC Fitness Advertisement',
    breadcrumbLabel: 'NUTRIX PRO AI UGC Fitness Ad',
    seoTitle: 'NUTRIX PRO AI UGC Fitness Ad Case Study | Ismail Sarder',
    seoSummary:
      'Vertical AI UGC fitness ad for a fictional whey protein brand combining creator framing and product shots.',
    category: 'AI UGC Ads',
    brand_name: '',
    duration: '0:26',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1795710909995_Gym.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1795710915209_Gemini_Generated_Image_kt3y47kt3y47kt3y.jpg',
    created_at: '2026-11-26T16:35:00.648608+00:00',
    summary:
      'This Concept Project presents a vertical AI-powered advertising concept created for NUTRIX PRO, a fictional chocolate whey protein brand. It pairs a consistent AI fitness influencer speaking on post-workout recovery with product demonstration sequences, American-style AI voiceover, and short-form social editing.',
    targetAudience: 'Fitness & Sports Nutrition Buyers (USA, UK, Canada & Europe)',
    creativeConcept:
      'Three-part vertical AI UGC fitness concept combining creator storytelling on post-workout recovery with product close-ups and a direct promotional close.',
    hook: 'Fitness influencer introduces the importance of post-workout recovery.',
    deliverables: [
      'Vertical 9:16 video advertisement (MP4)',
      'AI fitness influencer presentation',
      'Product demonstration & showcase close-ups',
      'AI voiceover & sound design',
    ],
  },
  {
    id: '5c09cccc-c232-4880-b5be-dcbd3cace5c4',
    slug: 'frostbolt-sr-cola-premium-cinematic-cgi-beverage-advertisement',
    path: '/portfolio/frostbolt-sr-cola-premium-cinematic-cgi-beverage-advertisement',
    title: 'FROSTBOLT SR COLA – Premium Cinematic CGI Beverage Advertisement',
    breadcrumbLabel: 'FROSTBOLT SR COLA CGI Ad',
    seoTitle: 'FROSTBOLT SR COLA CGI Beverage Ad | Ismail Sarder',
    seoSummary:
      'Vertical 9:16 CGI beverage spot for a fictional cola brand featuring ice bursts, water motion, and hero shots.',
    category: 'Product Commercials',
    brand_name: '',
    duration: '0:29',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1795708878348_1126.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1795708891297_Gemini_Generated_Image_ez81wjez81wjez81.jpg',
    created_at: '2026-11-26T16:01:16.635392+00:00',
    summary:
      'This Concept Project demonstrates a vertical CGI beverage commercial created for FROSTBOLT SR COLA, a fictional next-generation cola brand. It combines AI-powered product visualization, ice bursts, water simulations, dynamic camera movements, and sound design to build toward a final chilled hero shot.',
    targetAudience: 'Beverage & DTC CPG Brands (USA, UK, UAE & Europe)',
    creativeConcept:
      'Futuristic 9:16 vertical CGI beverage commercial pairing dramatic ice explosions, water motion, and product visualization with custom sound design.',
    hook: 'Dramatic chilled product reveal with ice bursts and dynamic camera motion built to communicate instant refreshment.',
    deliverables: [
      'Vertical 9:16 CGI commercial master (MP4)',
      'AI-powered 3D beverage visualization & ice VFX',
      'Custom sound design & pacing edit',
      'Commercial ad usage rights',
    ],
  },
  {
    id: 'd655e75d-9970-4022-919b-3c1bf7900707',
    slug: 'create-a-premium-ultra-realistic-youtube-thumbnail-for-a-luxury-dubai-real-estate-video-advertisement',
    path: '/portfolio/create-a-premium-ultra-realistic-youtube-thumbnail-for-a-luxury-dubai-real-estate-video-advertisement',
    title:
      'Create a premium, ultra-realistic YouTube thumbnail for a luxury Dubai real estate video advertisement.',
    breadcrumbLabel: 'Luxury Dubai Real Estate Ad',
    seoTitle: 'Dubai Luxury Villa Video Ad Case Study | Ismail Sarder',
    seoSummary:
      'Luxury Dubai villa video ad concept featuring an infinity pool, glass architecture, and skyline at sunset.',
    category: 'AI Video Ads',
    brand_name: '',
    duration: '1:00',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1795253831586_1120.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1795253838343_Gemini_Generated_Image_wcrfjdwcrfjdwcrf.jpg',
    created_at: '2026-11-21T09:37:13.199036+00:00',
    summary:
      'This Concept Project showcases a modern luxury villa in Dubai featuring an infinity swimming pool, contemporary floor-to-ceiling glass architecture, and the Dubai skyline at golden sunset. Styled in a black and gold palette, it demonstrates commercial visual presentation for luxury real estate video advertising.',
    targetAudience: 'Luxury Real Estate Buyers & Agencies (UAE, UK & International)',
    creativeConcept:
      'Golden-hour architectural showcase highlighting a Dubai modern villa, infinity pool, and skyline vistas in a rich black and gold aesthetic.',
    hook: 'Golden sunset reveal framing a modern Dubai villa infinity pool against the city skyline.',
    deliverables: [
      'Vertical 9:16 real estate video showcase (MP4)',
      'Golden-hour architectural visual direction',
      'Clean commercial edit',
      'Commercial ad usage rights',
    ],
  },
  {
    id: 'f3c0c460-4d46-4a76-a65d-eda1d194c74d',
    slug: 'lumin-serum-luxury-skincare-3d-cgi-product-commercial',
    path: '/portfolio/lumin-serum-luxury-skincare-3d-cgi-product-commercial',
    title: 'Lumin Serum – Luxury Skincare 3D CGI Product Commercial',
    breadcrumbLabel: 'Lumin Serum 3D CGI Ad',
    seoTitle: 'Lumin Serum 3D CGI Skincare Ad | Ismail Sarder',
    seoSummary:
      'Vertical 3D CGI skincare ad for Lumin Serum featuring macro glass bottle close-ups, liquid effects, and lighting.',
    category: 'AI Video Ads',
    brand_name: '',
    duration: '0:30',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1795018899779_1118__1_.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1795018912129_Gemini_Generated_Image_50nrh450nrh450nr.jpg',
    created_at: '2026-11-18T16:21:52.527472+00:00',
    summary:
      'This Concept Project presents a cinematic 3D CGI advertisement created for Lumin Serum with detailed bottle close-ups and luxury studio lighting. Featuring glossy liquid effects, glass reflections, and macro camera movements, every scene highlights skincare presentation for social and e-commerce campaigns.',
    targetAudience: 'Skincare & Beauty Buyers (Ages 22–42 · USA, UK, UAE & Europe)',
    creativeConcept:
      'Luxury 3D CGI skincare commercial featuring macro serum bottle reveals, glossy liquid textures, realistic glass reflections, and controlled camera motion.',
    hook: 'Macro glass serum bottle reveal paired with glossy liquid motion and soft studio reflections.',
    deliverables: [
      '9:16 Vertical CGI master video (MP4)',
      'Macro bottle & liquid 3D reveal sequences',
      'Color-graded skincare commercial edit',
      'Commercial ad usage rights',
    ],
  },
  // Batch 2 (Projects 5–8)
  {
    id: '399578be-8eb4-4249-b2a2-6f7d602cd1a9',
    slug: 'futuristic-wireless-earbuds-premium-3d-cgi-commercial',
    path: '/portfolio/futuristic-wireless-earbuds-premium-3d-cgi-commercial',
    title: 'Futuristic Wireless Earbuds – Premium 3D CGI Commercial',
    breadcrumbLabel: 'Wireless Earbuds 3D CGI Ad',
    seoTitle: 'Wireless Earbuds 3D CGI Commercial | Ismail Sarder',
    seoSummary:
      'Vertical 3D CGI wireless earbuds commercial with giant-scale product reveals, exploded views, and voiceover.',
    category: 'AI Video Ads',
    brand_name: '',
    duration: '0:20',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1795018637477_1118__2_.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1795018642761_Gemini_Generated_Image_6bzgqt6bzgqt6bzg.jpg',
    created_at: '2026-11-18T16:17:22.133201+00:00',
    summary:
      'This Concept Project demonstrates a vertical CGI commercial for a futuristic wireless earbuds concept featuring giant-scale 3D reveals and exploded-view animations. Dynamic camera movements, studio lighting, reflections, and voiceover illustrate how CGI visuals elevate tech hardware presentation.',
    targetAudience: 'Everyday Tech & Audio Commuters (USA, UK, Canada & Europe)',
    creativeConcept:
      'Vertical 3D CGI tech advertisement combining giant-scale earbuds reveals, exploded-view motion, reflective lighting, and voiceover.',
    hook: 'Giant-scale 3D earbuds reveal paired with exploded-view hardware motion in vertical framing.',
    deliverables: [
      '9:16 Vertical CGI commercial video (MP4)',
      'Exploded-view 3D hardware animation',
      'Voiceover & commercial pacing edit',
      'Commercial ad usage rights',
    ],
  },
  {
    id: '4d789c56-8a56-4468-b1be-c5114bdc4372',
    slug: 'ice-charge',
    path: '/portfolio/ice-charge',
    title: 'Ice Charge',
    breadcrumbLabel: 'Ice Charge Beverage Ad',
    seoTitle: 'Ice Charge Beverage Video Ad Case Study | Ismail Sarder',
    seoSummary:
      'Widescreen 16:9 beverage video ad featuring an energy drink can emerging from ice, water, and electric light.',
    category: 'AI UGC Ads',
    brand_name: '',
    duration: '0:10',
    aspect_ratio: '16:9',
    video_width: 1920,
    video_height: 1080,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911442584_1000030731.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794911443946_cover_5.jpg',
    created_at: '2026-11-17T10:29:02.070929+00:00',
    summary:
      'This Concept Project showcases an energy drink can bursting out of ice, water, and electric light in a focused widescreen spot. Crafted with bold contrast and high-energy pacing, it demonstrates scroll-stopping beverage visual presentation for social video feeds.',
    targetAudience: 'Beverage & Energy Drink Consumers (USA, UK, Canada & Europe)',
    creativeConcept:
      'Widescreen 16:9 beverage spot featuring an energy drink can emerging through ice shards, water splashes, and electric lighting.',
    hook: 'Energy drink can bursting through ice and electric light in the opening frame.',
    deliverables: [
      '16:9 widescreen commercial master (MP4)',
      'Ice, water, and electric lighting visual sequence',
      'High-contrast social video cut',
      'Commercial ad usage rights',
    ],
  },
  {
    id: '4d38355a-7862-439c-833f-00608a92317b',
    slug: 'feel-every-beat',
    path: '/portfolio/feel-every-beat',
    title: 'Feel Every Beat',
    breadcrumbLabel: 'Feel Every Beat Headphones CGI',
    seoTitle: 'Feel Every Beat Headphones CGI Ad | Ismail Sarder',
    seoSummary:
      '16:9 CGI headphones commercial featuring glowing sound waves, futuristic staging, and sleek hardware detail.',
    category: 'CGI Product Ads',
    brand_name: '',
    duration: '0:10',
    aspect_ratio: '16:9',
    video_width: 1920,
    video_height: 1080,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911385327_1000030730.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794911387040_cover_4.jpg',
    created_at: '2026-11-17T10:28:05.300886+00:00',
    summary:
      'This Concept Project features wireless headphones staged with glowing sound waves on a futuristic backdrop in widescreen framing. It highlights bass presence, clarity, and matte industrial hardware design for consumer tech campaigns.',
    targetAudience: 'Consumer Audio & Gadget Enthusiasts (USA, UK, Canada & Europe)',
    creativeConcept:
      'Rhythm-driven 16:9 CGI audio commercial framing wireless headphones with glowing sound waves on a futuristic stage.',
    hook: 'Glowing sound-wave pulse revealing wireless headphones in high-contrast studio lighting.',
    deliverables: [
      '16:9 Widescreen Hardware Master (MP4)',
      'Audio-Synced Motion Edit',
      'Meta & YouTube Ready Export',
      'Full Commercial Ad Rights',
    ],
  },
  {
    id: '1b4b2f01-35d0-4f6c-8b0d-e4d1af5edbfa',
    slug: 'run-the-future',
    path: '/portfolio/run-the-future',
    title: 'Run the Future',
    breadcrumbLabel: 'Run the Future Sneaker CGI',
    seoTitle: 'Run the Future Sneaker CGI Commercial | Ismail Sarder',
    seoSummary:
      '16:9 CGI sneaker commercial floating above a neon highway with close-ups of breathable performance mesh.',
    category: 'CGI Product Ads',
    brand_name: '',
    duration: '0:10',
    aspect_ratio: '16:9',
    video_width: 1920,
    video_height: 1080,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911297813_1000030729.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794911299691_cover_3.jpg',
    created_at: '2026-11-17T10:26:38.139113+00:00',
    summary:
      'This Concept Project showcases a performance sneaker floating above a neon-lit highway paired with a tight close-up of its breathable mesh construction. Built in 16:9 widescreen, it demonstrates kinetic footwear storytelling for sports and lifestyle brands.',
    targetAudience: 'Athletic & Streetwear Buyers (USA, UK, Canada & Europe)',
    creativeConcept:
      'High-energy 16:9 sneaker CGI spot combining neon-lit highway staging with macro mesh detail and kinetic camera motion.',
    hook: 'Performance sneaker floating above a neon-lit highway with tight breathable-mesh close-ups.',
    deliverables: [
      '16:9 Launch Commercial Master (MP4)',
      'Social Cutdown Adaptable',
      'High-Impact Sound Mix',
      'Full Commercial Ad Rights',
    ],
  },
  // Batch 3 (Projects 9–12)
  {
    id: '1955e4e7-ac24-497b-a4e4-269a670c83e0',
    slug: 'pure-bloom',
    path: '/portfolio/pure-bloom',
    title: 'Pure Bloom',
    breadcrumbLabel: 'Pure Bloom Serum CGI',
    seoTitle: 'Pure Bloom Jasmine Serum CGI Ad | Ismail Sarder',
    seoSummary:
      '16:9 CGI skincare spot showcasing a jasmine serum surrounded by white flowers and water droplets.',
    category: 'CGI Product Ads',
    brand_name: '',
    duration: '0:10',
    aspect_ratio: '16:9',
    video_width: 1920,
    video_height: 1080,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911228595_1000030728.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794911230117_cover_2.jpg',
    created_at: '2026-11-17T10:25:28.259065+00:00',
    summary:
      'This Concept Project showcases a fresh jasmine serum surrounded by white flowers and delicate water droplets. Soft lighting and clean botanical staging establish a natural, composed visual mood built for modern skincare product campaigns.',
    targetAudience: 'Clean Beauty & Botanical Skincare Shoppers (USA, UK, Canada & EU)',
    creativeConcept:
      'Soft, luminous 16:9 CGI skincare commercial pairing jasmine botanicals and water droplets with clean bottle staging.',
    hook: 'Fresh jasmine serum revealed amidst white flowers and suspended water droplets in soft studio light.',
    deliverables: [
      '16:9 Widescreen Commercial Master (MP4)',
      'PDP & Campaign Hero Cut',
      'Atmospheric Sound Design',
      'Full Commercial Ad Rights',
    ],
  },
  {
    id: '1817e637-4764-4b02-8028-210889abe477',
    slug: 'luxury-perfume-golden-desert',
    path: '/portfolio/luxury-perfume-golden-desert',
    title: 'Luxury Perfume (golden desert)',
    breadcrumbLabel: 'Luxury Perfume (Golden Desert)',
    seoTitle: 'Luxury Perfume Golden Desert CGI Ad | Ismail Sarder',
    seoSummary:
      '16:9 CGI fragrance commercial framing a luxury perfume bottle with warm golden desert waves and light.',
    category: 'CGI Product Ads',
    brand_name: '',
    duration: '0:10',
    aspect_ratio: '16:9',
    video_width: 1920,
    video_height: 1080,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911157939_1000030727.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794911159794_cover_1.jpg',
    created_at: '2026-11-17T10:24:18.219268+00:00',
    summary:
      'This Concept Project places a luxury perfume bottle amidst golden sand waves and warm desert light in a 16:9 widescreen CGI format. Sculptural reflections and gentle environmental movement create an elevated visual setting for fragrance advertising.',
    targetAudience: 'Luxury Fragrance Buyers (UAE, UK, USA & Europe)',
    creativeConcept:
      'Widescreen 16:9 CGI fragrance commercial blending golden-hour desert sand waves with warm amber product close-ups.',
    hook: 'Sunlit golden desert sand frames the perfume bottle in wide cinematic motion.',
    deliverables: [
      '16:9 Widescreen Campaign Master (MP4)',
      'Hero Website & YouTube Pre-Roll Cut',
      'Color-Graded Cinema Render',
      'Full Commercial Ad Rights',
    ],
  },
  {
    id: '2fc48fef-15e8-43ca-a69b-ba7966d5161c',
    slug: 'premium-sneakers-cinematic-cgi-product-commercial',
    path: '/portfolio/premium-sneakers-cinematic-cgi-product-commercial',
    title: 'Premium Sneakers – Cinematic CGI Product Commercial',
    breadcrumbLabel: 'Premium Sneakers CGI Ad',
    seoTitle: 'Premium Sneakers CGI Product Ad | Ismail Sarder',
    seoSummary:
      '9:16 CGI sneaker commercial with cinematic product rotations, dramatic lighting, and 3D camera motion.',
    category: 'CGI Product Ads',
    brand_name: '',
    duration: '0:30',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794739191187_shoes.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794739197194_1115_Shoe_thumbnail_16x9.jpg',
    created_at: '2026-11-15T10:38:19.183028+00:00',
    summary:
      'This Concept Project presents a dynamic CGI sneaker advertisement built around cinematic product rotations, dramatic studio lighting, and sweeping camera motion. Every sequence emphasizes the shoe silhouette, surface details, and style through 3D-inspired commercial storytelling.',
    targetAudience: 'Sneakerhead & Sportswear Buyers (USA, UK, Canada & Europe)',
    creativeConcept:
      'Dynamic 9:16 CGI footwear spot combining crisp product rotations, tactile material close-ups, and commercial visual effects.',
    hook: 'Floating footwear reveal spotlighting sculpted sole geometry and dramatic studio lighting.',
    deliverables: [
      '9:16 Social Commercial Cut (MP4)',
      '3D-Inspired Product Reveal Sequence',
      'SFX & Rhythm-Synced Edit',
      'Full Commercial Ad Rights',
    ],
  },
  {
    id: '5cee0882-d429-484b-8175-31eb92bfae99',
    slug: 'lumiere-smooth-glow-product-showcase',
    path: '/portfolio/lumiere-smooth-glow-product-showcase',
    title: 'LUMIÈRE – Smooth & Glow Product Showcase',
    breadcrumbLabel: 'LUMIÈRE Skincare Showcase',
    seoTitle: 'LUMIÈRE Smooth & Glow Skincare Ad | Ismail Sarder',
    seoSummary:
      'Vertical skincare commercial with dynamic liquid effects, macro product textures, and smooth transitions.',
    category: 'AI UGC Ads',
    brand_name: '',
    duration: '0:30',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794738419128_Body_wash.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794738427460_Body_wash_thumbnail_9x16.jpg',
    created_at: '2026-11-15T10:25:29.505351+00:00',
    summary:
      'This Concept Project presents a vertical skincare product showcase featuring dynamic liquid effects, macro product textures, and smooth cinematic transitions. Crafted in 9:16 framing, it demonstrates visual CGI storytelling for body wash and beauty brands.',
    targetAudience: 'Skincare & Beauty Buyers (Ages 22–42 · USA, UK, UAE & Europe)',
    creativeConcept:
      'Vertical 9:16 beauty showcase pairing dynamic liquid motion, macro texture details, and smooth cinematic cuts.',
    hook: 'Dynamic liquid sweep framing the skincare bottle in crisp macro studio lighting.',
    deliverables: [
      '9:16 Vertical Product Showcase (MP4)',
      'Macro Texture & Liquid Motion Sequences',
      'Cinematic Transition Edit',
      'Commercial Ad Usage Rights',
    ],
  },
  // Batch 4 (Projects 13–16)
  {
    id: '2e1c5146-4b8e-4b0b-aff4-699fb1111ade',
    slug: 'noire-luxury-perfume-cgi-commercial',
    path: '/portfolio/noire-luxury-perfume-cgi-commercial',
    title: 'NOIRÉ – Luxury Perfume CGI Commercial',
    breadcrumbLabel: 'NOIRÉ Perfume CGI Ad',
    seoTitle: 'NOIRÉ Luxury Perfume CGI Commercial | Ismail Sarder',
    seoSummary:
      '9:16 CGI perfume ad featuring dramatic obsidian lighting, atmospheric smoke, and elegant bottle rotations.',
    category: 'CGI Product Ads',
    brand_name: '',
    duration: '0:30',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794738300263_Perfume.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794738306514_Perfume_thumbnail_9x16.jpg',
    created_at: '2026-11-15T10:23:28.770993+00:00',
    summary:
      'This Concept Project delivers a vertical CGI perfume advertisement crafted with dramatic lighting, atmospheric smoke, slow bottle rotations, and refined visual effects. Built in 9:16 social framing, it illustrates dark luxury aesthetics for fragrance campaigns.',
    targetAudience: 'Luxury Fragrance & Gift Shoppers (USA, UK, UAE & Europe)',
    creativeConcept:
      'High-contrast vertical CGI fragrance commercial engineered with moody studio reflections, atmospheric smoke, and slow orbital camera motion.',
    hook: 'Dramatic obsidian rim lighting reveal highlighting dark luxury fragrance glass in the opening second.',
    deliverables: [
      '9:16 Vertical Master Video (MP4)',
      'Sound-Designed Commercial Cut',
      'Clean & Branded End-Slate Versions',
      'Full Commercial Ad Rights',
    ],
  },
  {
    id: 'eece6777-ded7-4229-b587-04ddc96695dc',
    slug: 'simple-fit-premium-feel-the-everyday-oversized-black-tee',
    path: '/portfolio/simple-fit-premium-feel-the-everyday-oversized-black-tee',
    title: 'Simple Fit. Premium Feel: The Everyday Oversized Black Tee',
    breadcrumbLabel: 'Oversized Black Tee AI UGC',
    seoTitle: 'Oversized Black Tee AI UGC Fashion Ad | Ismail Sarder',
    seoSummary:
      '9:16 fashion AI UGC ad showcasing a relaxed black tee in city street style with soft fabric drape and clean fit.',
    category: 'Fashion & Lifestyle',
    brand_name: '',
    duration: '0:30',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245883418_1000029757.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245890811_1000030088.png',
    created_at: '2026-11-09T17:38:12.532424+00:00',
    summary:
      'This Concept Project showcases a relaxed oversized black tee in everyday city street style paired with neutral trousers and clean sneakers. Emphasizing soft fabric drape and a comfortable cut, it illustrates relatable fashion AI UGC presentation.',
    targetAudience: 'Modern Apparel & Streetwear Consumers (USA, UK, Canada & EU)',
    creativeConcept:
      '9:16 fashion AI UGC video showcasing relaxed drape, fabric weight, and effortless everyday city styling.',
    hook: 'Clean everyday fit-check opening emphasizing fabric drape, comfort, and effortless styling.',
    deliverables: [
      'Final 9:16 Master Video (MP4)',
      'Social-Ready Ad Cut (Reels / TikTok / Meta)',
      'Clean & Captioned Versions',
      'Commercial Usage Rights Included',
    ],
  },
  {
    id: 'af7e8df2-638c-423f-a2df-8a86df843945',
    slug: 'pro-ugc-content-that-sells-real-product-demos-that-convert',
    path: '/portfolio/pro-ugc-content-that-sells-real-product-demos-that-convert',
    title: 'Pro UGC Content That Sells: Real Product Demos That Convert',
    breadcrumbLabel: 'Product Demo AI UGC Reel',
    seoTitle: 'Product Demo AI UGC Reel Case Study | Ismail Sarder',
    seoSummary:
      'Vertical AI UGC reel structured around problem-to-solution product demonstrations for TikTok and Meta.',
    category: 'AI UGC Ads',
    brand_name: '',
    duration: '0:50',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245792416_1000029756.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245801394_1000030087.png',
    created_at: '2026-11-09T17:36:43.34222+00:00',
    summary:
      'This Concept Project features UGC-style creator videos built around real product demos and a clear problem-to-solution narrative. Structured for TikTok, Instagram Reels, and Facebook Feeds, it focuses on holding viewer attention through direct visual proof.',
    targetAudience: 'DTC E-Commerce Shoppers (USA, UK, UAE, Canada & Europe)',
    creativeConcept:
      'Direct-to-camera 9:16 AI spokesperson compilation demonstrating problem-to-solution product storytelling and clear hook pacing.',
    hook: 'Show, don’t just tell—problem-to-solution product demo opener built for TikTok, Reels, and Meta.',
    deliverables: [
      '9:16 Vertical Master Video (MP4)',
      'Social-Ready Ad Cut (Reels / TikTok / Meta)',
      'Clean & Captioned Versions',
      'Commercial Usage Rights Included',
    ],
  },
  {
    id: '14b37ac4-fcdd-479e-8c6e-c60269af6671',
    slug: 'premium-sound-comfortable-all-day-everyday-headphones-review',
    path: '/portfolio/premium-sound-comfortable-all-day-everyday-headphones-review',
    title: 'Premium Sound, Comfortable All Day: Everyday Headphones Review',
    breadcrumbLabel: 'Everyday Headphones AI UGC',
    seoTitle: 'Everyday Headphones AI UGC Review | Ismail Sarder',
    seoSummary:
      'Vertical tech AI UGC video reviewing everyday headphones for work calls, focus time, and all-day comfort.',
    category: 'Gadgets & Technology',
    brand_name: '',
    duration: '0:30',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245706375_1000029755.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245714197_1000030086.png',
    created_at: '2026-11-09T17:35:15.925348+00:00',
    summary:
      'This Concept Project presents an everyday headphones review highlighting secure comfort and rich audio for work calls, focus time, and music breaks. Built in 9:16 vertical format, it demonstrates relatable creator-style storytelling for consumer electronics.',
    targetAudience: 'Everyday Tech & Audio Commuters (USA, UK, Canada & Europe)',
    creativeConcept:
      'Consumer electronics 9:16 AI UGC review spotlighting headband comfort, stylish industrial design, and everyday work-and-music versatility.',
    hook: 'Immediate audio-comfort contrast opening built to stop tech commuters mid-scroll.',
    deliverables: [
      '9:16 Vertical Master Video (MP4)',
      'Social-Ready Ad Cut (Reels / TikTok / Meta)',
      'Clean & Captioned Versions',
      'Commercial Usage Rights Included',
    ],
  },
  // Batch 5 (Projects 17–18)
  {
    id: '450af57c-75c5-4aea-b81e-237d1d2a0998',
    slug: 'lumera-skin-serum-hydrated-looking-skin-simple-routine',
    path: '/portfolio/lumera-skin-serum-hydrated-looking-skin-simple-routine',
    title: 'Lumera Skin Serum: Hydrated-Looking Skin, Simple Routine',
    breadcrumbLabel: 'Lumera Skin Serum AI UGC',
    seoTitle: 'Lumera Skin Serum AI UGC Ad | Ismail Sarder',
    seoSummary:
      'Vertical AI UGC skincare ad demonstrating lightweight Lumera Skin Serum application and nightly routine.',
    category: 'Beauty & Skincare',
    brand_name: '',
    duration: '0:30',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245604657_1000029754.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245611859_1000030085.png',
    created_at: '2026-11-09T17:33:33.734354+00:00',
    summary:
      'This Concept Project showcases Lumera Skin Serum as part of an approachable nightly routine emphasizing lightweight absorption and a fresh, hydrated appearance. Designed in 9:16 vertical framing, it blends conversational creator framing with clean beauty storytelling.',
    targetAudience: 'Skincare & Beauty Buyers (Ages 22–42 · USA, UK, UAE & Europe)',
    creativeConcept:
      'Skincare 9:16 AI UGC video ad demonstrating hydrating serum application, lightweight glow, and concise nightly routine pacing.',
    hook: 'Relatable tired-skin problem hook paired with lightweight nightly serum texture reveal.',
    deliverables: [
      '9:16 Vertical Master Video (MP4)',
      'Social-Ready Ad Cut (Reels / TikTok / Meta)',
      'Clean & Captioned Versions',
      'Commercial Usage Rights Included',
    ],
  },
  {
    id: '12a2503f-5681-4780-9993-0d4cea960fb8',
    slug: 'my-simple-serum-routine-an-honest-skincare-review',
    path: '/portfolio/my-simple-serum-routine-an-honest-skincare-review',
    title: 'My Simple Serum Routine: An Honest Skincare Review',
    breadcrumbLabel: 'Simple Serum Routine Review',
    seoTitle: 'Simple Serum Routine Skincare AI UGC Ad | Ismail Sarder',
    seoSummary:
      'Vertical skincare AI UGC review demonstrating real serum texture, effortless drop application, and a simple habit.',
    category: 'Beauty & Skincare',
    brand_name: '',
    duration: '0:50',
    aspect_ratio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245521871_1000029752.mp4',
    thumbnail_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245531277_1000030084.png',
    created_at: '2026-11-09T17:32:13.133733+00:00',
    summary:
      'This Concept Project walks viewers through an easy daily serum step, showing texture and simple drop application. Built around honest, no-fuss creator framing, it demonstrates approachable skincare storytelling for vertical social feeds.',
    targetAudience: 'Skincare & Beauty Buyers (Ages 22–42 · USA, UK, UAE & Europe)',
    creativeConcept:
      'Vertical 9:16 AI UGC skincare review highlighting an effortless daily serum habit with natural creator framing and clear application.',
    hook: 'Visual texture reveal & relatable daily skincare opening designed to capture attention in the first 2 seconds.',
    deliverables: [
      '9:16 Vertical Master Video (MP4)',
      'Social-Ready Ad Cut (Reels / TikTok / Meta)',
      'Clean & Captioned Versions',
      'Commercial Usage Rights Included',
    ],
  },
];

export const CASE_STUDIES: CaseStudyRecord[] = CASE_STUDY_SEEDS.map((seed) => ({
  ...seed,
  seoDescription: buildCaseStudySeoDescription(seed),
}));

export const CASE_STUDY_BY_PATH: Record<string, CaseStudyRecord> = Object.fromEntries(
  CASE_STUDIES.map((cs) => [cs.path, cs])
);

const CASE_STUDY_BY_ID: Record<string, CaseStudyRecord> = Object.fromEntries(
  CASE_STUDIES.map((cs) => [cs.id, cs])
);

const CASE_STUDY_BY_VIDEO_URL: Record<string, CaseStudyRecord> = Object.fromEntries(
  CASE_STUDIES.map((cs) => [cs.video_url, cs])
);

export function findCanonicalCaseStudy(project: {
  id?: string;
  title?: string;
  video_url?: string;
  videoUrl?: string;
}): CaseStudyRecord | undefined {
  if (project.id && CASE_STUDY_BY_ID[project.id]) {
    return CASE_STUDY_BY_ID[project.id];
  }
  const url = project.video_url || project.videoUrl;
  if (url && CASE_STUDY_BY_VIDEO_URL[url]) {
    return CASE_STUDY_BY_VIDEO_URL[url];
  }
  if (project.title) {
    return CASE_STUDY_BY_PATH[getCaseStudyPath(project.title)];
  }
  return undefined;
}

export function getCaseStudyByPath(pathname: string): CaseStudyRecord | undefined {
  return CASE_STUDY_BY_PATH[pathname];
}

export function mergeCaseStudyWithLiveProject(
  base: CaseStudyRecord,
  liveProjects?: SupabaseProject[]
): CaseStudyRecord {
  if (!liveProjects || liveProjects.length === 0) return base;
  const matched = liveProjects.find(
    (p) =>
      p.id === base.id ||
      slugifyProjectTitle(p.title) === base.slug ||
      (p.video_url && p.video_url === base.video_url)
  );
  if (!matched) return base;

  const brandName = (matched.brand_name || '').trim();
  const resolvedDuration = (matched.duration || '').trim() || base.duration;
  const resolvedHook = (matched.hook || '').trim() || base.hook;

  return {
    ...base,
    title: matched.title || base.title,
    category: matched.category || base.category,
    brand_name: brandName,
    duration: resolvedDuration,
    seoDescription: buildCaseStudySeoDescription({
      brand_name: brandName,
      duration: resolvedDuration,
      seoSummary: base.seoSummary,
    }),
    aspect_ratio: matched.aspect_ratio === '16:9' ? '16:9' : base.aspect_ratio,
    video_width: matched.video_width || base.video_width,
    video_height: matched.video_height || base.video_height,
    video_url: matched.video_url || base.video_url,
    thumbnail_url: matched.thumbnail_url || base.thumbnail_url,
    created_at: matched.created_at || base.created_at,
    targetAudience: base.targetAudience,
    creativeConcept: base.creativeConcept,
    hook: resolvedHook,
    deliverables: base.deliverables,
  };
}
