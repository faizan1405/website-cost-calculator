export type PackageId = 'basic' | 'medium' | 'advanced';
export type AdminPanelId = 'none' | 'lite' | 'advanced';

export interface TimelineStage {
  id: string;
  phase: string;
  title: string;
  description: string;
  daysLabel: string;
  colorClass: string;
}

export interface WebsitePackage {
  id: PackageId;
  name: string;
  subtitle: string;
  price: number;
  pagesLabel: string;
  productsIncluded: number;
  revisionsIncluded: number;
  extraRevisionCost: number;
  deliveryDays: string;
  timelineBreakdown: TimelineStage[];
  seoLevel: string;
  designSummary: string;
  highlights: string[];
  featured?: boolean;
}

export interface AdminPanelOption {
  id: AdminPanelId;
  name: string;
  price: number;
  features: string[];
}

export interface IntegrationOption {
  id: string;
  name: string;
  price: number;
  category:
    | 'Payments & Commerce'
    | 'Analytics & Tracking'
    | 'Marketing & CRM'
    | 'Communication & Booking'
    | 'Automation & Trust';
  does: string[];
  doesNot: string[];
}

export interface ComparisonRow {
  feature: string;
  basic: string;
  medium: string;
  advanced: string;
}

export interface SeoRow {
  feature: string;
  basic: string;
  mediumAdvanced: string;
}

export const WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: 'basic',
    name: 'Basic',
    subtitle: 'Business website',
    price: 12000,
    pagesLabel: 'Up to 5 main pages',
    productsIncluded: 50,
    revisionsIncluded: 1,
    extraRevisionCost: 2400, // 20% of 12,000
    deliveryDays: '5 days',
    timelineBreakdown: [
      {
        id: 't1',
        phase: 'Day 1',
        title: 'Kickoff & Structure',
        description: 'Requirements, content collection & layout',
        daysLabel: '1 day',
        colorClass: 'bg-[#121316] text-white',
      },
      {
        id: 't2',
        phase: 'Day 2',
        title: 'UI Design & Approval',
        description: 'Homepage & inner pages design review',
        daysLabel: '1 day',
        colorClass: 'bg-[#27282D] text-white',
      },
      {
        id: 't3',
        phase: 'Days 3–4',
        title: 'Build & Add-ons',
        description: 'Pages, products, forms & integrations',
        daysLabel: '2 days',
        colorClass: 'bg-[#121316] text-[#D4B475]',
      },
      {
        id: 't4',
        phase: 'Day 5',
        title: 'QA & Go Live',
        description: 'Mobile check, speed optimization & launch',
        daysLabel: '1 day',
        colorClass: 'bg-[#B8965A] text-white',
      },
    ],
    seoLevel: 'Basic SEO',
    designSummary: 'Clean layout, standard sections and basic animations.',
    highlights: [
      'Up to 5 main website pages',
      '50 initial products + categories',
      'Contact form, WhatsApp & call buttons',
      '1 design revision round included',
    ],
  },
  {
    id: 'medium',
    name: 'Medium',
    subtitle: 'Professional website',
    price: 22000,
    pagesLabel: 'Up to 10 main pages',
    productsIncluded: 50,
    revisionsIncluded: 2,
    extraRevisionCost: 4400, // 20% of 22,000
    deliveryDays: '10 days',
    timelineBreakdown: [
      {
        id: 't1',
        phase: 'Days 1–2',
        title: 'Kickoff & Wireframe',
        description: 'Requirements, sitemap & page structure',
        daysLabel: '2 days',
        colorClass: 'bg-[#121316] text-white',
      },
      {
        id: 't2',
        phase: 'Days 3–4',
        title: 'Custom UI Design',
        description: 'Design, light 3D/scroll & client approval',
        daysLabel: '2 days',
        colorClass: 'bg-[#27282D] text-white',
      },
      {
        id: 't3',
        phase: 'Days 5–8',
        title: 'Development & SEO',
        description: 'Pages, product pages, admin & integrations',
        daysLabel: '4 days',
        colorClass: 'bg-[#121316] text-[#D4B475]',
      },
      {
        id: 't4',
        phase: 'Days 9–10',
        title: 'QA, Speed & Launch',
        description: 'Technical SEO, PageSpeed check & deploy',
        daysLabel: '2 days',
        colorClass: 'bg-[#B8965A] text-white',
      },
    ],
    seoLevel: 'Full technical SEO',
    designSummary: 'Custom professional design, limited homepage scroll effects and light 3D elements.',
    highlights: [
      'Up to 10 main website pages',
      'Individual product pages & enquiry',
      'Full technical SEO + brochure download',
      '2 design revision rounds included',
    ],
    featured: true,
  },
  {
    id: 'advanced',
    name: 'Advanced',
    subtitle: 'Premium website',
    price: 30000,
    pagesLabel: 'Up to 20 main pages',
    productsIncluded: 50,
    revisionsIncluded: 3,
    extraRevisionCost: 6000, // 20% of 30,000
    deliveryDays: '14 days',
    timelineBreakdown: [
      {
        id: 't1',
        phase: 'Days 1–2',
        title: 'Discovery & Architecture',
        description: 'Requirements, UX flow & 20-page structure',
        daysLabel: '2 days',
        colorClass: 'bg-[#121316] text-white',
      },
      {
        id: 't2',
        phase: 'Days 3–5',
        title: 'Premium UI & 3D Hero',
        description: 'Bespoke design, scroll effects & approval',
        daysLabel: '3 days',
        colorClass: 'bg-[#27282D] text-white',
      },
      {
        id: 't3',
        phase: 'Days 6–11',
        title: 'Full Build & Integrations',
        description: 'Search/filters, RFQ, admin & integrations',
        daysLabel: '6 days',
        colorClass: 'bg-[#121316] text-[#D4B475]',
      },
      {
        id: 't4',
        phase: 'Days 12–14',
        title: 'Audit, PageSpeed & Launch',
        description: 'Full SEO audit, 90+/80+ speed & deploy',
        daysLabel: '3 days',
        colorClass: 'bg-[#B8965A] text-white',
      },
    ],
    seoLevel: 'Full technical SEO',
    designSummary: 'Premium design with advanced homepage scroll effects and 3D elements, primarily in the hero section.',
    highlights: [
      'Up to 20 main website pages',
      'Product search, filters & RFQ form',
      'Advanced scroll & homepage 3D effects',
      '3 design revision rounds included',
    ],
  },
];

export const ADMIN_PANELS: AdminPanelOption[] = [
  {
    id: 'none',
    name: 'No Admin Panel',
    price: 0,
    features: ['Static / code-managed product catalogue', 'No admin login required'],
  },
  {
    id: 'lite',
    name: 'Lite Admin Panel',
    price: 5000,
    features: [
      'Admin login',
      'Add, edit and delete products',
      'Manage categories',
      'View enquiries',
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced Admin Panel',
    price: 10000,
    features: [
      'All Lite features',
      'Manage content, banners and images',
      'Manage blogs and enquiries',
      'Dashboard and user management',
    ],
  },
];

export const INTEGRATION_PRICE = 2500;

export const INTEGRATIONS: IntegrationOption[] = [
  {
    id: 'payment-gateway',
    name: 'Payment gateway',
    price: 2500,
    category: 'Payments & Commerce',
    does: [
      'Lets customers pay you online via UPI, cards & netbanking',
      'Sends instant payment receipt to you and your customer',
    ],
    doesNot: ['Bank/Razorpay transaction charges or KYC paperwork'],
  },
  {
    id: 'donation-gateway',
    name: 'Donation gateway',
    price: 2500,
    category: 'Payments & Commerce',
    does: [
      'Lets supporters donate money online in a few clicks',
      'Sends an automatic thank-you receipt to the donor',
    ],
    doesNot: ['80G tax-exemption certificates or bank transaction fees'],
  },
  {
    id: 'shipping-api',
    name: 'Shipping API',
    price: 2500,
    category: 'Payments & Commerce',
    does: [
      'Connects courier partners like Shiprocket/Delhivery to your site',
      'Shows live delivery charges and order tracking to buyers',
    ],
    doesNot: ['Courier delivery charges or warehouse stock software'],
  },
  {
    id: 'invoice-pdf',
    name: 'Auto Invoice / Quote PDF',
    price: 2500,
    category: 'Payments & Commerce',
    does: [
      'Automatically creates a neat PDF bill or quote when someone orders',
      'Includes your business name, GST, and customer details',
    ],
    doesNot: ['Full accounting software setup like Tally or Zoho Books'],
  },
  {
    id: 'crm',
    name: 'CRM Lead Sync',
    price: 2500,
    category: 'Marketing & CRM',
    does: [
      'Sends every website enquiry straight into your sales CRM app',
      'Helps your sales team follow up without losing any lead',
    ],
    doesNot: ['Monthly CRM software bill or custom sales automation'],
  },
  {
    id: 'google-sheets',
    name: 'Google Sheets Sync',
    price: 2500,
    category: 'Marketing & CRM',
    does: [
      'Saves every website enquiry automatically into a Google Sheet',
      'Your whole team can view new leads live in one sheet',
    ],
    doesNot: ['Complex Excel formulas or custom billing sheets'],
  },
  {
    id: 'email-marketing',
    name: 'Email marketing',
    price: 2500,
    category: 'Marketing & CRM',
    does: [
      'Collects visitor emails so you can send offers and updates later',
      'Connects your site to tools like Mailchimp or Brevo',
    ],
    doesNot: ['Writing monthly email newsletters or paid email plans'],
  },
  {
    id: 'whatsapp-api',
    name: 'WhatsApp API',
    price: 2500,
    category: 'Communication & Booking',
    does: [
      'Sends automatic WhatsApp updates to customers when they enquire or order',
      'Connects your official WhatsApp Business number',
    ],
    doesNot: ['WhatsApp per-message charges paid to Meta/provider'],
  },
  {
    id: 'live-chat',
    name: 'Live chat widget',
    price: 2500,
    category: 'Communication & Booking',
    does: [
      'Adds a small chat box on your website for instant visitor questions',
      'You can reply to visitors directly from your phone or laptop',
    ],
    doesNot: ['Staff to sit and reply 24/7 or paid chat software plans'],
  },
  {
    id: 'ai-chatbot',
    name: 'AI FAQ Chatbot',
    price: 2500,
    category: 'Communication & Booking',
    does: [
      'Automatically answers common customer questions 24/7',
      'Asks for the visitor’s name and phone number for your team',
    ],
    doesNot: ['Monthly AI usage charges if a paid AI plan is needed'],
  },
  {
    id: 'sms-service',
    name: 'SMS service',
    price: 2500,
    category: 'Communication & Booking',
    does: [
      'Sends instant SMS alerts or OTPs when someone submits a form',
      'Keeps customers updated via text message',
    ],
    doesNot: ['Government SMS registration fees or SMS recharge packs'],
  },
  {
    id: 'appointment-booking',
    name: 'Appointment booking',
    price: 2500,
    category: 'Communication & Booking',
    does: [
      'Lets clients pick a date and time to book a call or visit',
      'Adds confirmed bookings straight to your Google Calendar',
    ],
    doesNot: ['Paid booking app subscriptions or multi-branch staff scheduling'],
  },
  {
    id: 'google-search-console',
    name: 'Google Search Console',
    price: 2500,
    category: 'Analytics & Tracking',
    does: [
      'Registers your website with Google so it can appear in search results',
      'Shows which Google searches bring people to your site',
    ],
    doesNot: ['Monthly SEO work or #1 Google ranking guarantee'],
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics (GA4)',
    price: 2500,
    category: 'Analytics & Tracking',
    does: [
      'Shows how many people visit your website each day',
      'Tells you which pages they like and where they come from',
    ],
    doesNot: ['Monthly marketing reports or running paid ads'],
  },
  {
    id: 'google-tag-manager',
    name: 'Google Tag Manager',
    price: 2500,
    category: 'Analytics & Tracking',
    does: [
      'Creates one clean place to add ad and tracking codes later',
      'Makes it easy for your marketing team to track button clicks',
    ],
    doesNot: ['Paid cloud hosting or running your ad campaigns'],
  },
  {
    id: 'meta-pixel',
    name: 'Meta Pixel',
    price: 2500,
    category: 'Analytics & Tracking',
    does: [
      'Connects your website to Facebook & Instagram ads',
      'Helps you show ads again to people who visited your website',
    ],
    doesNot: ['Creating ad designs or your Facebook/Instagram ad budget'],
  },
  {
    id: 'google-reviews',
    name: 'Google Reviews Widget',
    price: 2500,
    category: 'Automation & Trust',
    does: [
      'Shows your real 5-star Google Business reviews on your website',
      'Builds instant trust with new visitors',
    ],
    doesNot: ['Paid review-widget monthly plan (if you choose a paid tool)'],
  },
  {
    id: 'social-feed',
    name: 'Instagram / LinkedIn Feed',
    price: 2500,
    category: 'Automation & Trust',
    does: [
      'Automatically shows your latest Instagram or LinkedIn posts on your site',
      'Keeps your website looking active and updated',
    ],
    doesNot: ['Designing or posting content on your social media'],
  },
  {
    id: 'multi-language',
    name: 'Multi-Language Switcher',
    price: 2500,
    category: 'Automation & Trust',
    does: [
      'Adds a button so visitors can read your site in 2+ languages (e.g. English/Hindi)',
      'Makes your business easy to understand for local & global buyers',
    ],
    doesNot: ['Writing manual translations for every custom paragraph'],
  },
  {
    id: 'webhooks-zapier',
    name: 'Zapier / Make Webhooks',
    price: 2500,
    category: 'Automation & Trust',
    does: [
      'Connects your website forms to other apps you already use',
      'Automatically notifies your team when a new enquiry arrives',
    ],
    doesNot: ['Monthly Zapier/Make subscription fees'],
  },
];

export const PRODUCT_BATCH_SIZE = 50;
export const PRODUCT_BATCH_PRICE = 1500;

export const PRODUCT_TIERS = [
  { id: 'tier-50', label: '1–50 products', maxProducts: 50, extraBatches: 0, charge: 0 },
  { id: 'tier-100', label: '51–100 products', maxProducts: 100, extraBatches: 1, charge: 1500 },
  { id: 'tier-150', label: '101–150 products', maxProducts: 150, extraBatches: 2, charge: 3000 },
  { id: 'tier-200', label: '151–200 products', maxProducts: 200, extraBatches: 3, charge: 4500 },
];

export const PAYMENT_MILESTONES = [
  {
    id: 'advance',
    percent: 30,
    title: 'Advance',
    timing: 'Before design starts',
    colorClass: 'bg-[#121316] text-white',
  },
  {
    id: 'design-approval',
    percent: 30,
    title: 'Design approval',
    timing: 'After design approval, before backend',
    colorClass: 'bg-[#27282D] text-white',
  },
  {
    id: 'before-launch',
    percent: 30,
    title: 'Before launch',
    timing: 'After completion, before going live',
    colorClass: 'bg-[#121316] text-[#D4B475]',
  },
  {
    id: 'post-live',
    percent: 10,
    title: 'Post-live',
    timing: 'Within 3 working days after launch',
    colorClass: 'bg-[#B8965A] text-white',
  },
];

export const PACKAGE_COMPARISON_ROWS: ComparisonRow[] = [
  { feature: 'Main website pages', basic: 'Up to 5', medium: 'Up to 10', advanced: 'Up to 20' },
  { feature: 'Initial product listing', basic: '50 products', medium: '50 products', advanced: '50 products' },
  { feature: 'Responsive design', basic: 'Standard', medium: 'Professional', advanced: 'Premium' },
  { feature: 'Product categories', basic: 'Included', medium: 'Included', advanced: 'Included' },
  { feature: 'Individual product pages', basic: 'Not included', medium: 'Included', advanced: 'Included' },
  { feature: 'Product search and filters', basic: 'Not included', medium: 'Not included', advanced: 'Included' },
  { feature: 'Contact form', basic: 'Included', medium: 'Included', advanced: 'Included' },
  { feature: 'WhatsApp + call buttons', basic: 'Included', medium: 'Included', advanced: 'Included' },
  { feature: 'Individual product enquiry', basic: 'Not included', medium: 'Included', advanced: 'Included' },
  { feature: 'Request a quote form (RFQ)', basic: 'Not included', medium: 'Not included', advanced: 'Included' },
  { feature: 'Google Maps / social links', basic: 'Included', medium: 'Included', advanced: 'Included' },
  { feature: 'Brochure download', basic: 'Not included', medium: 'Included', advanced: 'Included' },
  { feature: 'Animation', basic: 'Basic', medium: 'Enhanced', advanced: 'Premium' },
  { feature: 'Scroll-based effects', basic: 'Not included', medium: 'Limited', advanced: 'Advanced' },
  { feature: '3D effects (homepage only)', basic: 'Not included', medium: 'Limited', advanced: 'Advanced' },
  { feature: 'SEO', basic: 'Basic', medium: 'Full technical', advanced: 'Full technical' },
  { feature: 'Speed optimization', basic: 'Included', medium: 'Included', advanced: 'Included' },
  { feature: 'Design revision rounds', basic: '1', medium: '2', advanced: '3' },
  { feature: 'Technical support', basic: '6 months', medium: '6 months', advanced: '6 months' },
  { feature: 'Estimated delivery', basic: '5 days', medium: '10 days', advanced: '14 days' },
  { feature: 'Admin panel / integrations', basic: 'Paid add-ons', medium: 'Paid add-ons', advanced: 'Paid add-ons' },
  { feature: 'Domain and hosting', basic: 'Client provides', medium: 'Client provides', advanced: 'Client provides' },
];

export const TECHNICAL_SEO_ROWS: SeoRow[] = [
  { feature: 'Titles, descriptions, headings', basic: 'Included', mediumAdvanced: 'Included' },
  { feature: 'ALT tags, SEO-friendly URLs', basic: 'Included', mediumAdvanced: 'Included' },
  { feature: 'XML sitemap, robots.txt', basic: 'Included', mediumAdvanced: 'Included' },
  { feature: 'Semantic HTML', basic: 'Included', mediumAdvanced: 'Included' },
  { feature: 'Canonical tags', basic: 'Not included', mediumAdvanced: 'Included' },
  { feature: 'Schema / structured data', basic: 'Not included', mediumAdvanced: 'Included' },
  { feature: 'Open Graph / social card tags', basic: 'Not included', mediumAdvanced: 'Included' },
  { feature: 'Internal linking optimization', basic: 'Not included', mediumAdvanced: 'Included' },
  { feature: 'Crawlability / indexing configuration', basic: 'Not included', mediumAdvanced: 'Included' },
  { feature: 'Core Web Vitals optimization', basic: 'Not included', mediumAdvanced: 'Included' },
  { feature: 'Technical SEO audit', basic: 'Not included', mediumAdvanced: 'Included' },
];

export const CANCELLATION_POLICY = [
  { stage: 'Before work starts', policy: 'Refund payment, less any agreed costs already incurred.' },
  { stage: 'During design', policy: 'Charge for design work already completed.' },
  { stage: 'After design approval', policy: 'Charge for design and development work already completed.' },
  { stage: 'After development is complete', policy: 'Full agreed project amount is payable.' },
];

export const SUPPORT_INCLUDED = [
  'Existing feature bug fixes',
  'Code-related error fixes',
  'Broken functionality and navigation fixes',
  'Responsive layout and display issues',
  'Contact form issues',
  'Bugs in agreed integrations',
];

export const SUPPORT_NOT_INCLUDED = [
  'New features, pages or design changes',
  'Content updates or product additions',
  'Hosting or third-party service issues',
  'Issues caused by changes made by the client or another developer',
];

export const OWNERSHIP_HANDOVER_POINTS = [
  'Client receives complete ownership of the custom-developed website after full payment. Third-party assets and software remain subject to their licences.',
  'Website source code, database files where applicable, agreed access credentials and admin panel access (if purchased).',
  "Website deployment on the client's hosting after 90% payment, plus Google PageSpeed Insights performance report. Final source code and complete handover follow full payment.",
  'No compulsory monthly website ownership or development fee.',
];

export const GENERAL_TERMS = [
  'The quotation is valid for 3 months from the date of issue.',
  'Client provides and pays for domain, hosting, product data, descriptions, photos and other required assets. Product photography, writing and image editing are not included.',
  'Up to 50 initial products are included. Additional listings cost extra (₹1,500 per additional batch of up to 50 products).',
  'Only the agreed features are included. Extra pages, features and expanded 3D effects require a separate quote.',
  'Design approval should be given in writing. Major changes after approval are charged separately.',
  'Client provides required third-party accounts, API keys and access permissions. Subscription, gateway, API and licence fees are paid by the client.',
  'Changes made by the client or another developer are not covered by free technical support. Fixes will be quoted separately.',
  'SEO covers code-level work only; third-party setups are paid integrations. Search engine ranking is not guaranteed.',
  'Applicable GST, if any, is additional.',
];
