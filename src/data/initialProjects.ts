import { PortfolioItem } from '../types.ts';
import { findCanonicalCaseStudy } from './caseStudiesData.ts';

// Fallback static dataset backed exclusively by Ismail Sarder's real Supabase assets
const rawInitialProjects: PortfolioItem[] = [
  {
    id: '12a2503f-simple-serum-routine',
    title: 'My Simple Serum Routine: An Honest Skincare Review',
    brandName: '',
    category: 'Beauty & Skincare',
    duration: '0:50',
    format: '9:16 Vertical Video (TikTok / Reels)',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245531277_1000030084.png',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245521871_1000029752.mp4',
    hook: 'Candid daily skincare opener contrasting complicated routines with one simple hydrating serum step.',
    angle: 'Honest Routine Review',
    creativeObjective:
      'Capture attention immediately with natural creator framing and demonstrate effortless everyday serum application.',
    overview:
      'Vertical AI UGC skincare review concept engineered for TikTok, Instagram Reels, and Meta social video testing.',
    scriptBreakdown: {
      hook: 'Direct-to-camera opening calling out cluttered 10-step skincare routines.',
      agitation: 'Highlighting wasted spend and skin irritation from too many overlapping products.',
      demonstration: 'Simple daily serum application highlighting hydration, glow, and lightweight texture.',
      cta: 'Clear call-to-action prompting viewers to simplify their daily skincare routine.',
    },
    keyFeatures: [
      '9:16 Vertical Master Video (MP4)',
      'Captioned & Clean Masters',
      'Multiple Hook Variations Ready',
      'Full Commercial Usage Rights',
    ],
    targetMarket: 'USA, UK, UAE, Canada & Europe',
  },
  {
    id: '450af57c-lumera-skin-serum',
    title: 'Lumera Skin Serum: Hydrated-Looking Skin, Simple Routine',
    brandName: '',
    category: 'Beauty & Skincare',
    duration: '0:26',
    format: '9:16 Vertical Video',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245611859_1000030085.png',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245604657_1000029754.mp4',
    hook: 'Visual hydration reveal highlighting luminous skin texture within the opening 2 seconds.',
    angle: 'Before-After Glow & Ease',
    creativeObjective:
      'Showcase hydrated skin results and straightforward routine positioning for DTC skincare audiences.',
    overview:
      'Performance-focused AI UGC skincare creative designed for Reels and TikTok acquisition campaigns.',
    scriptBreakdown: {
      hook: 'Close-up natural skin reveal introducing the hydration transformation.',
      agitation: 'Addressing dull, dehydrated skin despite using heavy creams.',
      demonstration: 'Lightweight serum application and dewy skin finish showcase.',
      cta: 'Clean end-screen offer prompt built for Meta and TikTok traffic.',
    },
    keyFeatures: [
      '9:16 Vertical Master Video (MP4)',
      'Social Captions & Sound Mix',
      'Product Benefit Callouts',
      'Full Commercial Usage Rights',
    ],
    targetMarket: 'USA, UK, Canada & Europe',
  },
  {
    id: '14b37ac4-everyday-headphones-review',
    title: 'Premium Sound, Comfortable All Day: Everyday Headphones Review',
    brandName: '',
    category: 'Gadgets & Technology',
    duration: '0:30',
    format: '9:16 Vertical Video',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245714197_1000030086.png',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245706375_1000029755.mp4',
    hook: 'Relatable creator unboxing and comfort hook spotlighting all-day listening ergonomics.',
    angle: 'Everyday Comfort & Sound Clarity',
    creativeObjective:
      'Overcome buyer hesitation around headphone clamp pressure and battery life with candid creator storytelling.',
    overview:
      'Vertical AI UGC consumer tech review spotlighting comfort, acoustic clarity, and modern industrial design.',
    scriptBreakdown: {
      hook: 'Immediate ear-comfort & sound check pattern interrupt for daily commuters.',
      agitation: 'Calling out heavy headphones that cause ear fatigue after one hour.',
      demonstration: 'Cushioned fit demonstration, clean studio shots, and everyday carry versatility.',
      cta: 'Direct-response close tailored for consumer tech e-commerce.',
    },
    keyFeatures: [
      '9:16 Vertical Master Video (MP4)',
      'Authentic Tech Creator Framing',
      'Voiceover & SFX Polish',
      'Full Commercial Usage Rights',
    ],
    targetMarket: 'USA, UK, Canada & Europe',
  },
  {
    id: 'af7e8df2-pro-ugc-content-that-sells',
    title: 'Pro UGC Content That Sells: Real Product Demos That Convert',
    brandName: '',
    category: 'AI UGC Ads',
    duration: '0:27',
    format: '9:16 Vertical Video',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245801394_1000030087.png',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245792416_1000029756.mp4',
    hook: 'High-clarity spokesperson opener breaking down why clear product demonstrations outperform generic ads.',
    angle: 'Direct-to-Camera Spokesperson Proof',
    creativeObjective:
      'Demonstrate lifelike AI spokesperson delivery, vocal inflection, and conversion-focused product framing.',
    overview:
      'AI spokesperson demonstration showcasing conversational delivery, crisp visual storytelling, and platform-ready pacing.',
    scriptBreakdown: {
      hook: 'Direct eye-contact hook contrasting scroll-past ads with visual proof.',
      agitation: 'Why static product photos fail to build buyer confidence in cold social feeds.',
      demonstration: 'Paced feature walk-through with kinetic emphasis and clean product visibility.',
      cta: 'Structured closing CTA ready for paid acquisition testing.',
    },
    keyFeatures: [
      '9:16 Vertical Master Video (MP4)',
      'Spokesperson Voice & Lip-Sync Precision',
      'Kinetic Ad Captions',
      'Full Commercial Usage Rights',
    ],
    targetMarket: 'USA, UK, UAE, Canada & Europe',
  },
  {
    id: 'eece6777-oversized-black-tee',
    title: 'Simple Fit. Premium Feel: The Everyday Oversized Black Tee',
    brandName: '',
    category: 'Fashion & Lifestyle',
    duration: '0:24',
    format: '9:16 TikTok / Reels',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794245890811_1000030088.png',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794245883418_1000029757.mp4',
    hook: 'Clean streetwear fit-check opener spotlighting heavyweight drape and tailored oversized proportions.',
    angle: 'Capsule Essential Fit Check',
    creativeObjective:
      'Showcase garment drape, collar structure, and effortless everyday styling for modern DTC fashion labels.',
    overview:
      'Apparel AI UGC concept showcasing fit, fabric weight, and clean minimalist styling across social feeds.',
    scriptBreakdown: {
      hook: 'Crisp outfit frame highlighting relaxed shoulder drop and clean neckline.',
      agitation: 'Fixing boxy or flimsy tees that lose shape after a single wash.',
      demonstration: 'Close-up silhouette and movement showcase illustrating breathable comfort.',
      cta: 'Clean wardrobe staple CTA crafted for Meta & TikTok apparel ads.',
    },
    keyFeatures: [
      '9:16 Vertical Master Video (MP4)',
      'Apparel Fit & Movement Pacing',
      'Clean & Captioned Exports',
      'Full Commercial Usage Rights',
    ],
    targetMarket: 'USA, UK, Canada & Europe',
  },
  {
    id: '5cee0882-lumiere-body-wash',
    title: 'LUMIÈRE – Smooth & Glow Product Showcase',
    brandName: '',
    category: 'AI UGC Ads',
    duration: '0:25',
    format: '9:16 Vertical Video',
    thumbnail:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-thumbnails/thumbnails/1794738427460_Body_wash_thumbnail_9x16.jpg',
    videoUrl:
      'https://ogzrhiwvgahjnazeuxmg.supabase.co/storage/v1/object/public/portfolio-videos/videos/1794738419128_Body_wash.mp4',
    hook: 'Sensory skincare opener framing rich lather texture and luminous finish in the first 2 seconds.',
    angle: 'Sensory Glow Showcase',
    creativeObjective:
      'Elevate everyday body care with tactile visual texture and aspirational bathroom aesthetic.',
    overview:
      'Personal care AI video creative combining sensory close-ups with polished vertical storytelling.',
    scriptBreakdown: {
      hook: 'Tactile product bottle reveal in soft warm ambient lighting.',
      agitation: 'Replacing drying cleansers with gentle hydrating daily care.',
      demonstration: 'Rich texture showcase and smooth skin finish demonstration.',
      cta: 'Clean luxury callout tailored for Reels and TikTok beauty shoppers.',
    },
    keyFeatures: [
      '9:16 Vertical Master Video (MP4)',
      'Tactile Beauty Visual Direction',
      'Music & Audio Mastering',
      'Full Commercial Usage Rights',
    ],
    targetMarket: 'USA, UK, UAE & Europe',
  },
];

export const initialProjects: PortfolioItem[] = rawInitialProjects.map((item) => {
  const canonical = findCanonicalCaseStudy(item);
  if (!canonical) return item;
  return {
    ...item,
    duration: canonical.duration,
    hook: canonical.hook,
    overview: canonical.summary,
  };
});
