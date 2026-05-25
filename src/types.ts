export interface ValueDetail {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface FounderProfile {
  name: string;
  title: string;
  location: string;
  bioParagraphs: string[];
}

export interface CareerFormState {
  name: string;
  phone: string;
  email: string;
  position: string;
  about: string;
}

export interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export const BRAND_VALUES: ValueDetail[] = [
  {
    id: 'family-first',
    title: 'Family First',
    description: 'We measure our milestones in terms of generations, not fiscal quarters. Trust, honor, and mutual support form our core foundation.',
    iconName: 'Users'
  },
  {
    id: 'integrity',
    title: 'Absolute Integrity',
    description: 'Our presence in Lewisville, North Carolina guarantees a standard of personal relationship and premium transparency. We honor each commitment, prioritizing collaborative trust above short-term yields.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'hard-work',
    title: 'Grit & Industry',
    description: 'Our legacy is defined by structural discipline and dedicated execution. We apply operational excellence daily, driving regional prosperity with persistent North Carolina craftsmanship.',
    iconName: 'Hammer'
  },
  {
    id: 'generational-legacy',
    title: 'Generational Legacy',
    description: 'We construct durable economic value through smart assets, sustainable business practices, and solid investment infrastructure for successive generations.',
    iconName: 'TrendingUp'
  }
];

export const FOUNDER_INFO: FounderProfile = {
  name: 'Dylan Gray',
  title: 'Founder & Managing Member',
  location: 'Lewisville, Forsyth County, NC',
  bioParagraphs: [
    'Dylan Gray established TheGrayUSA LLC to transition a storied legacy of resilience and partnership into the modern global economy. Tracing dynamic ancestry from Northumberland, England in the 17th century, through Ireland, to the industrial heartlands of North Carolina, Dylan leads the organization with an uncompromising commitment to structural integrity, professional excellence, and multi-generational stewardship.',
    'As Managing Member, Dylan oversees a diversified multi-asset holding portfolio with deep strategic focus. He directs the firm\'s capital deployment with a commitment to partner success, community development, and premium asset preservation. By marrying legacy values with forward-thinking operational standards, he ensures the firm bridges proven historical wisdom with institutional-grade opportunities.',
    'Under Dylan\'s stewardship, the firm partners with highly respected, values-aligned enterprises in Winston-Salem, Lewisville, and across the state. Every venture is structured to preserve generational wealth, expand regional business infrastructure, and secure sustainable prosperity.'
  ]
};

export const CAREER_POSITIONS = [
  'Acquisitions & Asset Specialist',
  'Operations Portfolio Assistant',
  'Strategic General Partnership',
  'Local Business Development Associate',
  'Family Office Administration',
  'General Career Inquiry'
];
