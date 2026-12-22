import { STUDIO_CONFIG } from "@/config/studio";

export type ServiceOption =
  | "Premium Website Development"
  | "Promotional & AI Videos"
  | "Posters & Banners"
  | "Social Media Designs"
  | "YouTube Thumbnails"
  | "Multiple Services"
  | "Other";

export interface StudioService {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  ctaServiceValue: ServiceOption;
  featured?: boolean;
  deliverables: string[];
  visualFrame: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: "website-development",
    number: "01",
    title: "PREMIUM WEBSITE DEVELOPMENT",
    shortTitle: "Website Development",
    description:
      "Create beautiful, modern, responsive websites that turn visitors into customers.",
    ctaServiceValue: "Premium Website Development",
    featured: true,
    deliverables: [
      "Bespoke Editorial Layouts",
      "Desktop & Mobile Responsive Craft",
      "Conversion-Focused User Flows",
      "Performance & SEO Foundations",
    ],
    visualFrame: "/frames/ezgif-frame-060.webp",
  },
  {
    id: "promotional-ai-videos",
    number: "02",
    title: "PROMOTIONAL & AI VIDEOS",
    shortTitle: "Promotional Videos",
    description:
      "Create engaging promotional videos and AI-powered visual content that capture attention.",
    ctaServiceValue: "Promotional & AI Videos",
    deliverables: [
      "Brand & Product Promo Reels",
      "AI-Powered Visual Storytelling",
      "Motion Graphics & Pacing",
    ],
    visualFrame: "/frames/ezgif-frame-180.webp",
  },
  {
    id: "posters-banners-social",
    number: "03",
    title: "POSTERS, BANNERS & SOCIAL MEDIA DESIGNS",
    shortTitle: "Posters & Banners",
    description:
      "Create visually compelling designs that communicate your brand and attract customers.",
    ctaServiceValue: "Posters & Banners",
    deliverables: [
      "Campaign Posters & Ad Banners",
      "Social Media Feed & Story Kits",
      "Cohesive Brand Visual Direction",
    ],
    visualFrame: "/frames/ezgif-frame-120.webp",
  },
  {
    id: "youtube-thumbnail-design",
    number: "04",
    title: "YOUTUBE THUMBNAIL DESIGN",
    shortTitle: "YouTube Thumbnails",
    description:
      "Design attractive thumbnails that make video content stand out.",
    ctaServiceValue: "YouTube Thumbnails",
    deliverables: [
      "High-Clarity Visual Hierarchy",
      "Expressive Focal Composition",
      "Scroll-Stopping Typography",
    ],
    visualFrame: "/frames/ezgif-frame-180.webp",
  },
];

export const WHY_CHOOSE_AVORA = [
  {
    index: "01",
    title: "Creative and modern design approach.",
    detail:
      "Thoughtful visual craft rooted in contemporary editorial aesthetics rather than recycled templates.",
  },
  {
    index: "02",
    title: "Premium visual presentation.",
    detail:
      "Deliberate lighting, typography, and composition designed to elevate how customers perceive your brand.",
  },
  {
    index: "03",
    title: "Responsive website development.",
    detail:
      "Clean, reliable digital experiences engineered to perform smoothly across desktop, tablet, and mobile screens.",
  },
  {
    index: "04",
    title: "Solutions tailored to business requirements.",
    detail:
      "Every layout, video concept, and design piece is shaped around your specific audience and objectives.",
  },
  {
    index: "05",
    title: "Clear project communication.",
    detail:
      "Direct, responsive collaboration from initial discovery through revisions and final delivery.",
  },
  {
    index: "06",
    title: "Focus on customer enquiries and business growth.",
    detail:
      "Every creative decision serves a real commercial goal—helping visitors trust your business and reach out.",
  },
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "STEP 01",
    title: "DISCOVER",
    description: "Understand the business, requirements, and goals.",
  },
  {
    number: "STEP 02",
    title: "PLAN",
    description: "Define the creative direction and project approach.",
  },
  {
    number: "STEP 03",
    title: "CREATE",
    description: "Design and develop the requested solution.",
  },
  {
    number: "STEP 04",
    title: "REFINE",
    description: "Review the work and make agreed improvements.",
  },
  {
    number: "STEP 05",
    title: "DELIVER",
    description: "Deliver the completed project.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What services does AVORA provide?",
    answer:
      "AVORA Creative Digital Studio (AVORA Digital Studio) specializes in four core areas: premium and business website development, promotional video creation and AI video production, poster and banner design with social media creative design, and YouTube thumbnail design.",
  },
  {
    question: "How can I start a project?",
    answer: `You can start right away by filling out the enquiry form in our Contact section or reaching out directly on WhatsApp (${STUDIO_CONFIG.whatsappDisplay}) or Instagram (${STUDIO_CONFIG.instagramUsername}). Once you share your goals, we review your requirements and outline the next steps.`,
  },
  {
    question: "How long does website development take?",
    answer:
      "Timelines depend on the scope, number of pages, custom features, and content readiness of your project. After discussing your exact requirements during the discovery step, we share a realistic schedule tailored to your website.",
  },
  {
    question: "Can I request a custom design?",
    answer:
      "Yes. Every website, promotional visual, poster, social media creative, and thumbnail is crafted around your brand identity, audience, and business requirements rather than generic templates.",
  },
  {
    question: "Do you create promotional and AI videos?",
    answer:
      "Yes. We handle promotional video creation and AI video production designed to capture attention for product showcases, brand introductions, and digital campaigns.",
  },
  {
    question: "How can I get a quotation?",
    answer:
      "Pricing varies depending on the service and project scope. Share what you need via our enquiry form or WhatsApp, and we will prepare a clear, customized quotation based on your exact deliverables.",
  },
  {
    question: "How do I contact AVORA?",
    answer: `You can reach AVORA directly on WhatsApp (${STUDIO_CONFIG.whatsappDisplay}), connect with us on our official Instagram (${STUDIO_CONFIG.instagramUsername}), or submit your project brief directly in the Contact section below.`,
  },
];

export const ENQUIRY_SERVICE_OPTIONS: ServiceOption[] = [
  "Premium Website Development",
  "Promotional & AI Videos",
  "Posters & Banners",
  "Social Media Designs",
  "YouTube Thumbnails",
  "Multiple Services",
  "Other",
];
