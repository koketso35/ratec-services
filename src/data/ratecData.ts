import workshopBannerFallback from '../assets/images/ratec_workshop_banner_1797178005120.jpg';
import technicianPhoto from '../assets/images/technician_onsite_support_1797178005851.jpg';
import heavyPlantPhoto from '../assets/images/heavy_mining_plant_1797178008183.jpg';
import yardDepotPhoto from '../assets/images/burgersfort_yard_depot_1797178006575.jpg';

export type ServiceCategory =
  | 'Machine Repairs'
  | 'Attachment Design & Manufacture'
  | 'Machine Engine & Hydraulic Servicing'
  | 'Precision Line Boring Services'
  | '24/7 Breakdown Call-Outs & Parts';

export interface ApproachPillar {
  id: string;
  title: string;
  description: string;
}

export interface CoreServiceDetail {
  id: string;
  category: ServiceCategory;
  title: string;
  summary: string;
  bullets?: string[];
  badgeText: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  rating: number;
  ownerReply: string;
}

export const COMPANY_INFO = {
  brandShort: 'RTEC',
  brandName: 'RTEC Services',
  legalName: 'RTEC Services (Pty) Ltd',
  phoneDisplay: '072 217 0221',
  phoneHref: 'tel:+27722170221',
  whatsappHref: 'https://wa.me/27722170221',
  address: '30 Nong Street, Elephant Hills, Burgersfort, 1150',
  plusCode: '889M+CX',
  hours: 'Open 24 hours (Monday – Sunday)',
  mapsHref: 'https://maps.app.goo.gl/eBvWYZWdnccq9wf87',
  serviceBelt: 'Burgersfort, Steelpoort & the Limpopo / Mpumalanga mining belt',
} as const;

export const MEDIA_ASSETS = {
  workshopBannerPrimary:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTNHnHjrCDpWp_Hr7vJQmCcRSLCmi8XRErDoXetQKPhraLTSRUKDktc2WPJCSyD60-uNwPht1jPHB8BIhcovg9q07nf_xzYKvwVlzalq3S3WSi7YL1rw-PE_40eopn3DVjxqB7yd5FWvefO_rVlDf4WYQFOj4HZEcafJpTg6Wg0gB9cpRUeyI7KmWcF1wi87bn11x0Mvzm_dnDkz9X3wNKdDJPqdO8L2l_k9yYF_7SJ6EXPE0qpjAWbQ',
  workshopBannerFallback,
  technicianPhoto,
  heavyPlantPhoto,
  yardDepotPhoto,
} as const;

export const EXPERTISE_DISCIPLINES = [
  'Fabrication',
  'Mechanical Engineering',
  'Mining',
  'Plant Equipment',
  'Project Management',
  'Drawing Office Services',
] as const;

export const ABOUT_INTRO =
  'At RTEC Services, we bring together a wealth of expertise in Fabrication, Mechanical Engineering, Mining, Plant Equipment, Project Management, and Drawing Office services. Our commitment to excellence drives us to deliver top-tier solutions to our valued clients.';

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    id: 'quality-assurance',
    title: 'Quality Assurance',
    description:
      'We uphold a high-quality service policy, recognizing that quality is an ongoing journey of improvement. Our systems and controls are continually upgraded to align with this policy, ensuring our customers get the best quality we can offer.',
  },
  {
    id: 'client-centric',
    title: 'Client-Centric',
    description:
      'We take pride in assisting and delivering exceptional value to our clients. Whether it’s servicing mobile elevated work platforms (MEWPs), material handling machinery repairs, handling hydraulic cylinder repairs, or manufacturing sturdy attachments, we prioritize professionalism.',
  },
  {
    id: 'reliability',
    title: 'Reliability',
    description:
      'Our team follows OEM specifications meticulously, ensuring safe and efficient operation. We stand by our work, offering guarantees and transparent policies that build trust with our clients.',
  },
];

export const SERVICES_OVERVIEW =
  'RTEC Services specializes in the comprehensive repair of mobile elevating work platforms (MEWPs) and earth moving equipment. In addition, we manufacture earth moving machinery and MEWP attachments and equipment tailored to enhance operational efficiency. We also supply a wide range of high-quality and OEM spec parts to ensure the optimal performance of your machinery and equipment.';

export const CORE_SERVICES: CoreServiceDetail[] = [
  {
    id: 'machine-repairs',
    category: 'Machine Repairs',
    title: 'Machine Repairs',
    summary: 'We provide comprehensive maintenance and repair solutions for:',
    bullets: [
      'MEWPs (Mobile Elevating Work Platforms)',
      'Earth Moving Machinery',
      'Attachments & Equipment',
    ],
    badgeText: 'MEWPs & Earth Moving',
  },
  {
    id: 'attachment-manufacture',
    category: 'Attachment Design & Manufacture',
    title: 'Attachment Design & Manufacture',
    summary: 'We design and manufacture custom attachments to suit your machine and work requirements:',
    bullets: [
      'Buckets',
      'Hook attachments',
      'Jib arms with static hook',
      'Skyglazier',
      'Fork extensions',
      'Hydraulic Cylinders',
      'Man cages / platforms / baskets',
      'Mobile A-frames',
    ],
    badgeText: 'Custom Engineered',
  },
  {
    id: 'engine-hydraulic-servicing',
    category: 'Machine Engine & Hydraulic Servicing',
    title: 'Machine Engine & Hydraulic Servicing',
    summary:
      'We provide servicing for Mobile Elevating Work Platforms (MEWPs) and Earth Moving Machines, including their hydraulic systems. We exclusively use OEM service kits to ensure the highest quality and reliability.',
    bullets: [
      'OEM service kits exclusively',
      'Hydraulic system diagnostics & pressure testing',
      'Scheduled MEWP & earth moving maintenance',
    ],
    badgeText: 'OEM Service Kits',
  },
  {
    id: 'precision-line-boring',
    category: 'Precision Line Boring Services',
    title: 'Precision Line Boring Services',
    summary:
      'We specialize in accurate and reliable line boring, ensuring optimal alignment and performance for heavy machinery and industrial components. Whether on-site or in our workshop, our experienced technicians deliver precision machining to restore worn-out bores, bearings, pins, bushings, and pivot points.',
    bullets: [
      'On-site mobile & workshop line boring',
      'Bores, bearings, pins, bushings & pivot points',
      'OEM alignment tolerances restored',
    ],
    badgeText: 'On-Site & Workshop',
  },
];

export const FORM_SERVICE_OPTIONS: ServiceCategory[] = [
  'Machine Repairs',
  'Attachment Design & Manufacture',
  'Machine Engine & Hydraulic Servicing',
  'Precision Line Boring Services',
  '24/7 Breakdown Call-Outs & Parts',
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'review-1',
    quote: 'Fast and reliable service. Always ready to assist when it is urgent.',
    author: 'Verified Google Customer',
    rating: 5,
    ownerReply: 'Thank you—always ready to help with urgent requests.',
  },
  {
    id: 'review-2',
    quote: 'Reliable mining equipment service in Burgersfort with quick response times.',
    author: 'Verified Google Customer',
    rating: 5,
    ownerReply: 'Appreciate your support—call us anytime, 24/7.',
  },
];
