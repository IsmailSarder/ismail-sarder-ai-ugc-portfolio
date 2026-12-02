import { PortfolioItem } from '../components/VideoModal.tsx';
import { findCanonicalCaseStudy } from './caseStudiesData.ts';

export const CGI_CATEGORIES = [
  'CGI Product Ads',
  'Product Commercials',
  '3D Product Animation',
] as const;

// Actual Supabase-hosted CGI commercials created by Ismail Sarder
const RAW_CGI_INITIAL_PROJECTS: PortfolioItem[] = [
  {
    id: '2e1c5146-noire-perfume-cgi',
    title: 'NOIRÉ – Luxury Perfume CGI Commercial',
    category: 'CGI Product Ads',
    serviceType: 'CGI Product Ads',
    duration: '0:30',
    format: '9:16 Vertical Commercial',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794738306514_Perfume_thumbnail_9x16.jpg',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794738300263_Perfume.mp4',
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794738300263_Perfume.mp4',
    aspect_ratio: '9:16',
    aspectRatio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_mime_type: 'video/mp4',
    hook: 'Dramatic obsidian rim lighting reveal highlighting dark luxury fragrance glass in the opening second.',
    angle: 'Luxury Fragrance CGI Showcase',
    isConcept: true,
    targetAudience: 'Luxury Fragrance & Gift Shoppers (USA, UK, UAE & Europe)',
    creativeConcept:
      'High-contrast vertical CGI fragrance commercial engineered with moody studio reflections, slow orbital camera motion, and luxury visual pacing.',
    overview:
      'High-contrast vertical CGI fragrance commercial crafted for luxury perfume launches across Instagram Reels, TikTok, and Meta Ads.',
    deliverables: [
      '9:16 Vertical Master Video (MP4)',
      'Sound-Designed Commercial Cut',
      'Clean & Branded End-Slate Versions',
      'Full Commercial Ad Rights',
    ],
    keyFeatures: [
      '9:16 Vertical Master Video (MP4)',
      'Sound-Designed Commercial Cut',
      'Clean & Branded End-Slate Versions',
      'Full Commercial Ad Rights',
    ],
    targetMarket: 'USA, UK, UAE & Europe',
  },
  {
    id: '2fc48fef-sneakers-cgi',
    title: 'Premium Sneakers – Cinematic CGI Product Commercial',
    category: 'CGI Product Ads',
    serviceType: 'CGI Product Ads',
    duration: '0:26',
    format: '9:16 Vertical Commercial',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794739197194_1115_Shoe_thumbnail_16x9.jpg',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794739191187_shoes.mp4',
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794739191187_shoes.mp4',
    aspect_ratio: '9:16',
    aspectRatio: '9:16',
    video_width: 1080,
    video_height: 1920,
    video_mime_type: 'video/mp4',
    hook: 'Dynamic floating footwear reveal spotlighting sculpted sole geometry and texture detail.',
    angle: 'Kinetic 3D Footwear Reveal',
    isConcept: true,
    targetAudience: 'Sneakerhead & Sportswear Buyers (USA, UK, Canada & Europe)',
    creativeConcept:
      'Dynamic CGI footwear spot combining crisp camera sweeps, tactile material close-ups, and energetic commercial editing.',
    overview:
      'Cinematic CGI sneaker advertisement designed to showcase silhouette, texture, and athletic energy for DTC footwear drops.',
    deliverables: [
      '9:16 Social Commercial Cut',
      '4K Product Reveal Sequence',
      'SFX & Rhythm-Synced Edit',
      'Full Commercial Ad Rights',
    ],
    keyFeatures: [
      '9:16 Social Commercial Cut',
      '4K Product Reveal Sequence',
      'SFX & Rhythm-Synced Edit',
      'Full Commercial Ad Rights',
    ],
    targetMarket: 'USA, UK, Canada & Europe',
  },
  {
    id: '1817e637-golden-desert-perfume',
    title: 'Luxury Perfume (Golden Desert)',
    category: 'CGI Product Ads',
    serviceType: 'CGI Product Ads',
    duration: '0:22',
    format: '16:9 Widescreen Commercial',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794911159794_cover_1.jpg',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911157939_1000030727.mp4',
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911157939_1000030727.mp4',
    aspect_ratio: '16:9',
    aspectRatio: '16:9',
    video_width: 1920,
    video_height: 1080,
    video_mime_type: 'video/mp4',
    hook: 'Sunlit golden desert sand reveals warm amber fragrance bottle in wide cinematic framing.',
    angle: 'Environmental CGI Product Storytelling',
    isConcept: true,
    targetAudience: 'Luxury Fragrance Buyers (UAE, UK, USA & Europe)',
    creativeConcept:
      'Widescreen 16:9 CGI fragrance commercial blending warm golden-hour desert textures with refined product close-ups.',
    overview:
      'Widescreen CGI product commercial placing a signature luxury fragrance in a sculptural golden desert environment.',
    deliverables: [
      '16:9 Widescreen Campaign Master',
      'Hero Website & YouTube Pre-Roll Cut',
      'Color-Graded Cinema Render',
      'Full Commercial Ad Rights',
    ],
    keyFeatures: [
      '16:9 Widescreen Campaign Master',
      'Hero Website & YouTube Pre-Roll Cut',
      'Color-Graded Cinema Render',
      'Full Commercial Ad Rights',
    ],
    targetMarket: 'UAE, UK, USA & Europe',
  },
  {
    id: '1955e4e7-pure-bloom-cgi',
    title: 'Pure Bloom',
    category: 'CGI Product Ads',
    serviceType: 'CGI Product Ads',
    duration: '0:20',
    format: '16:9 Widescreen Commercial',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794911230117_cover_2.jpg',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911228595_1000030728.mp4',
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911228595_1000030728.mp4',
    aspect_ratio: '16:9',
    aspectRatio: '16:9',
    video_width: 1920,
    video_height: 1080,
    video_mime_type: 'video/mp4',
    hook: 'Botanical petal motion unfolding cleanly around the product silhouette in soft studio light.',
    angle: 'Botanical Beauty CGI Reveal',
    isConcept: true,
    targetAudience: 'Clean Beauty & Botanical Skincare Shoppers (USA, UK, Canada & EU)',
    creativeConcept:
      'Soft, luminous CGI commercial pairing natural botanical movement with clean packaging presentation for beauty launches.',
    overview:
      'Refined botanical CGI commercial highlighting purity, ingredient inspiration, and shelf appeal for modern beauty brands.',
    deliverables: [
      '16:9 Widescreen Commercial Master',
      'PDP & Campaign Hero Cut',
      'Atmospheric Sound Design',
      'Full Commercial Ad Rights',
    ],
    keyFeatures: [
      '16:9 Widescreen Commercial Master',
      'PDP & Campaign Hero Cut',
      'Atmospheric Sound Design',
      'Full Commercial Ad Rights',
    ],
    targetMarket: 'USA, UK, Canada & Europe',
  },
  {
    id: '1b4b2f01-run-the-future-cgi',
    title: 'Run the Future',
    category: 'CGI Product Ads',
    serviceType: 'CGI Product Ads',
    duration: '0:22',
    format: '16:9 Widescreen Commercial',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794911299691_cover_3.jpg',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911297813_1000030729.mp4',
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911297813_1000030729.mp4',
    aspect_ratio: '16:9',
    aspectRatio: '16:9',
    video_width: 1920,
    video_height: 1080,
    video_mime_type: 'video/mp4',
    hook: 'High-speed camera tracking shot introducing futuristic performance footwear under dramatic studio beams.',
    angle: 'Futuristic Product Launch Film',
    isConcept: true,
    targetAudience: 'Athletic & Streetwear Buyers (USA, UK, Canada & Europe)',
    creativeConcept:
      'Futuristic 16:9 sneaker CGI launch concept built with sleek kinetic camera transitions and bold silhouette lighting.',
    overview:
      'Futuristic footwear launch spot combining high-energy motion direction and sculptural studio lighting.',
    deliverables: [
      '16:9 Launch Commercial Master',
      'Social Cutdown Adaptable',
      'High-Impact Sound Mix',
      'Full Commercial Ad Rights',
    ],
    keyFeatures: [
      '16:9 Launch Commercial Master',
      'Social Cutdown Adaptable',
      'High-Impact Sound Mix',
      'Full Commercial Ad Rights',
    ],
    targetMarket: 'USA, UK, Canada & Europe',
  },
  {
    id: '4d38355a-feel-every-beat-cgi',
    title: 'Feel Every Beat',
    category: 'CGI Product Ads',
    serviceType: 'CGI Product Ads',
    duration: '0:21',
    format: '16:9 Widescreen Commercial',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794911387040_cover_4.jpg',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911385327_1000030730.mp4',
    video_url:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794911385327_1000030730.mp4',
    aspect_ratio: '16:9',
    aspectRatio: '16:9',
    video_width: 1920,
    video_height: 1080,
    video_mime_type: 'video/mp4',
    hook: 'Bass-reactive visual pulse framing sleek wireless audio hardware in deep studio contrast.',
    angle: 'Consumer Tech CGI Commercial',
    isConcept: true,
    targetAudience: 'Consumer Audio & Gadget Enthusiasts (USA, UK, Canada & Europe)',
    creativeConcept:
      'Rhythm-driven 16:9 CGI audio commercial showcasing acoustic energy, matte industrial design, and hardware craftsmanship.',
    overview:
      'Bass-synced CGI audio commercial engineered for wireless headphone and consumer electronics product launches.',
    deliverables: [
      '16:9 Widescreen Hardware Master',
      'Audio-Synced Motion Edit',
      'Meta & YouTube Ready Export',
      'Full Commercial Ad Rights',
    ],
    keyFeatures: [
      '16:9 Widescreen Hardware Master',
      'Audio-Synced Motion Edit',
      'Meta & YouTube Ready Export',
      'Full Commercial Ad Rights',
    ],
    targetMarket: 'USA, UK, Canada & Europe',
  },
];

export const CGI_INITIAL_PROJECTS: PortfolioItem[] = RAW_CGI_INITIAL_PROJECTS.map((item) => {
  const canonical = findCanonicalCaseStudy(item);
  if (!canonical) return item;
  return {
    ...item,
    title: canonical.title,
    duration: canonical.duration,
    hook: canonical.hook,
    creativeConcept: canonical.creativeConcept,
    targetAudience: canonical.targetAudience,
    overview: canonical.summary,
    deliverables: canonical.deliverables,
    keyFeatures: canonical.deliverables,
  };
});
