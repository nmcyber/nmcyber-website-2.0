import { Linkedin, Mail, Phone, Youtube } from 'lucide-react';
import type { Metadata } from 'next';
import type { NavigationItem } from '@/types/navigation';

// Company information
export const COMPANY_INFO = {
  name: 'NMCYBER',
  tagline: 'Empowering Humans. Protecting Businesses.',
  shortDescription: 'Custom Cybersecurity Awareness Training Built for Humans, Not  Hackers. ',
  longDescription:
    'NMCYBER helps Small and Medium Businesses transform their employees into cyber-aware defenders through custom, human-centric cybersecurity training. We replace boring check-the-box courses with interactive, role-based programs that build real behavioural change, reducing cyber risk at its human source.',
  email: 'info@nmcyber.com.au',
  longDescriptionAlt:
    'We turn SMB employees into cyber-aware defenders, replacing check-the-box courses with interactive, role-based training that reduces risk at its human source.',
  website: 'https://nmcyber.com.au',
  phone: '+61 421 212 628',
};

export const LAUNCHPAD_URL = 'https://cyberseclaunchpad.com/';

export const CONTACT_LINKS = [
  { Icon: Mail, text: COMPANY_INFO.email, href: `mailto:${COMPANY_INFO.email}` },
  {
    Icon: Phone,
    text: COMPANY_INFO.phone,
    href: `tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`,
  },
] as const;

export const SERVICE_DIRECTORY = {
  id: 'our-services',
  title: 'How we can help',
  seo: {
    title: 'Human-Centric Cyber Security Services',
    description:
      'Explore NMCyber’s vulnerability assessments, penetration testing, risk assessments, tailored training, independent research and candidate screening.',
  },
  enquiryLabel: 'Ask about',
  enquiryDestination: { pathname: '/contact-us', hash: 'contact' },
  services: [
    {
      id: 'vulnerability-assessments',
      slug: 'vulnerability-assessments' as const,
      enquiryOption: 'Vulnerability assessment',
      name: 'Vulnerability Assessments',
      cta: 'vulnerability assessments',
      icon: 'scan',
      question: 'Where are our systems exposed, and what should we fix first?',
      description:
        'We identify weaknesses in your systems and provide evidence and practical recommendations to help you prioritise fixes.',
    },
    {
      id: 'penetration-testing',
      slug: 'penetration-testing' as const,
      enquiryOption: 'Penetration testing',
      name: 'Penetration Testing',
      cta: 'pen testing',
      icon: 'shield',
      question: 'If someone exploited a weakness, what could they access?',
      description:
        'We test within an agreed scope and explain any demonstrated weaknesses, their business impact and recommended fixes.',
    },
    {
      id: 'threat-and-risk-assessment',
      slug: 'threat-and-risk-assessments' as const,
      enquiryOption: 'Threat and risk assessment',
      name: 'Threat and Risk Assessments',
      cta: 'risk assessments',
      icon: 'radar',
      question: 'What could disrupt our business, and which risks should we address first?',
      description:
        'We identify risks to your operations and provide a prioritised improvement plan with proposed owners and review dates.',
    },
    // Disabled until the Governance, Risk and Compliance card is approved.
    // {
    //   id: 'governance-risk-and-compliance',
    //   enquiryOption: 'Governance and policy support',
    //   name: 'Governance, Risk and Compliance',
    //   cta: 'governance and compliance',
    //   icon: 'governance',
    //   question:
    //     'Are our security responsibilities clear, and can we show how we meet our obligations?',
    //   description:
    //     'We review your policies and supporting evidence, then provide an action plan to close gaps against agreed requirements.',
    // },
    {
      id: 'education-and-training',
      slug: 'education-and-training' as const,
      enquiryOption: 'Team education and training',
      name: 'Tailored Education and Training',
      cta: 'team training',
      icon: 'education',
      question: 'Would our people know what to do when a security issue comes up in their role?',
      description:
        'We design workshops and practical exercises around decisions your people face, from checking payment details to investigating alerts.',
    },
    {
      id: 'independent-research',
      slug: 'independent-research' as const,
      enquiryOption: 'Independent research',
      name: 'Independent Research Services',
      cta: 'independent research',
      icon: 'research',
      question: 'What evidence do we need before we choose a security product or approach?',
      description:
        'We investigate your question and explain the findings, their limitations and what they mean for your decision.',
    },
    {
      id: 'screening-and-onboarding',
      slug: 'candidate-screening-onboarding' as const,
      enquiryOption: 'Candidate screening and onboarding',
      name: 'Candidate Screening and New Hire Onboarding',
      cta: 'candidate screening',
      icon: 'people',
      question: 'How can we tell what a candidate can do and what support they’ll need once hired?',
      description:
        'We assess candidates against role requirements and can develop an onboarding plan around each new hire’s needs.',
    },
  ],
  contact: {
    title: 'Have a different question?',
    description: 'Tell us what your team is working through.',
    action: 'Talk to NMCyber',
  },
};

// Navigation structure with submenus
export const NAVIGATION_WITH_SUBMENUS: NavigationItem[] = [
  {
    name: 'Products',
    href: '/products',
    submenus: [
      {
        name: 'LaunchPad Platform',
        href: 'https://cyberseclaunchpad.com/',
        external: true,
      },
    ],
  },
  {
    name: 'Services',
    href: '/services',
    mobileOverviewLabel: 'View all services',
    submenus: SERVICE_DIRECTORY.services.map(({ slug, name }) => ({
      name,
      href: `/services/${slug}`,
    })),
  },
  {
    name: 'Resources',
    href: '/resources',
    mobileOverviewLabel: 'View all resources',
    submenus: [
      { name: 'Available Resources', href: '/resources#available' },
      { name: 'How to Use Resources', href: '/resources#how-to-use' },
    ],
  },
  {
    name: 'About Us',
    href: '/about-us',
    mobileOverviewLabel: 'About the company',
    submenus: [
      { name: 'Why Choose NMCYBER', href: '/products#why-choose' },
      { name: 'Who We Are', href: '/about-us#who-we-are' },
    ],
  },
  {
    name: 'Academy',
    href: 'https://cyberseclaunchpad.com/',
    external: true,
    submenus: [],
  },
];

// Footer Sitemap
export const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  // { label: 'Pricing', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'Academy', href: 'https://cyberseclaunchpad.com/' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const CONTACT_CTA_LINK = {
  href: '/contact-us#contact',
  text: 'Contact Us',
};

export const PLATFORM_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Pricing', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const SOCIAL_LINKS = [
  {
    icon: Youtube,
    href: 'https://www.youtube.com/@nm-cyber/videos',
    className: 'bg-[var(--color-secondary-red-50)] hover:bg-red-600',
    label: 'Visit our YouTube channel',
  },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/company/nmcyber',
    className: 'hover:bg-blue-700',
    label: 'Visit our LinkedIn page',
  },
];

export const WEBSITE_TERMS = {
  title: 'Website Terms',
  lastUpdated: '26 November 2026',
  intro:
    'These terms govern your use of the NMCYBER website and its public resources. By accessing or using this site, you agree to use it lawfully and in accordance with these terms.',
  contactEmail: 'info@nmcyber.com.au',
  sections: [
    {
      heading: 'Information on this website',
      paragraphs: [
        'We provide general information about cybersecurity, our services, and learning opportunities. Public articles, checklists, and examples are designed to support learning and preparation—they do not replace tailored advice or an assessment specific to your environment.',
        'While we take care to keep our content accurate, cybersecurity guidance evolves quickly and may not address every circumstance. Always verify current information before relying on it for a decision.',
      ],
    },
    {
      heading: 'Enquiries and paid work',
      paragraphs: [
        'Submitting an enquiry does not establish a client engagement, reserve a place, or create any payment obligation. Consulting, training, investigations, and other paid services only commence under a separately agreed scope and terms.',
        'Before any learning booking is confirmed, we will provide the relevant delivery details, inclusions, pricing, and booking terms. All payment arrangements are confirmed directly under the applicable booking or engagement agreement.',
      ],
    },
    {
      heading: 'Incident enquiries',
      paragraphs: [
        'This website is not an emergency incident response service. Do not rely on a website form submission to secure urgent assistance. Availability and the scope of any incident response engagement must be confirmed separately.',
      ],
    },
    {
      heading: 'Learning and career outcomes',
      paragraphs: [
        'Our learning activities are designed to build the capabilities outlined for each session or program. Individual progress depends on your preparation, participation, and ongoing practice—participation does not guarantee a qualification, placement, interview, or employment.',
      ],
    },
    {
      heading: 'Using free resources',
      paragraphs: [
        'Unless a resource states otherwise, you may download, print, and adapt our blank worksheets for personal learning or internal business use. Please retain NMCYBER or CyberSec LaunchPad attribution and any included notices on copies shared internally.',
        'Contact us for written permission before reselling a resource, publishing it as your own, distributing it publicly, or using it to deliver paid training. Any third-party material remains subject to its own rights and terms.',
      ],
    },
    {
      heading: 'Authorised practice',
      paragraphs: [
        'Apply technical exercises strictly to systems and data you own or have explicit authorisation to test. Always follow workplace procedures and the defined scope of any approved engagement—public learning material is never permission to test another organisation’s systems.',
      ],
    },
    {
      heading: 'Respectful and lawful use',
      paragraphs: [
        'You must not misuse this website, interfere with its operation, attempt unauthorised access, or submit material you do not have the right to share. We reserve the right to restrict access to protect the website and its users.',
      ],
    },
    {
      heading: 'Links and external services',
      paragraphs: [
        'This website may link to external services and resources operated by third parties. A link does not imply that we control or endorse everything on that service—please review their own terms and privacy policies.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'Nothing in these terms excludes, restricts, or modifies any rights or remedies that cannot lawfully be excluded, including applicable guarantees under the Australian Consumer Law. Separate engagement terms apply to paid services, subject to those statutory rights.',
      ],
    },
    {
      heading: 'Changes and contact',
      paragraphs: [
        'We may update this website and these terms from time to time; the “Last updated” date reflects the current published version. If you have questions or would like permission to use a resource, contact us at info@nmcyber.com.au.',
      ],
    },
  ],
};

// Service packages
export const SERVICE_PACKAGES = [
  {
    name: 'CyberSpark',
    tagline: 'Starter Pack',
    price: '$499',
    frequency: '/month',
    bestFor: 'New to training',
    description:
      'Designed to build basic cybersecurity awareness and create a baseline culture of security. Perfect for SMBs new to cybersecurity training.',
    features: [
      'Foundational Cybersecurity Awareness Training (Customised)',
      'Cyber Hygiene Essentials Training',
      'One Phishing Simulation Campaign',
      'Basic Onboarding Module for New Staff',
      'Awareness Posters and Tips Pack (Digital)',
    ],
    callToAction: 'Get Started',
    href: '/packages/cyberspark',
    popular: false,
  },
  {
    name: 'HumanShield',
    tagline: 'Pro Pack',
    price: '$1,199',
    frequency: '/month',
    bestFor: 'Growing businesses',
    description:
      'Designed to strengthen security behaviours and create internal cybersecurity advocates. Perfect for SMBs looking to scale maturity and reduce human-related risks.',
    features: [
      'Full Cybersecurity Awareness Program (Role-Based)',
      'Quarterly Refresher Training',
      'Monthly Microlearning Campaigns',
      '3 Phishing Simulations (per year)',
      'Cybersecurity Champions Program',
      'Behavioural Nudging Toolkit',
      'Risk-Based Employee Profiling',
      'Reporting Dashboard Access',
    ],
    callToAction: 'Upgrade Security',
    href: '/packages/humanshield',
    popular: true,
  },
  {
    name: 'CultureLock',
    tagline: 'Premium Pack',
    price: '$2,499',
    frequency: '/month',
    bestFor: 'High-risk, compliance-driven',
    description:
      "Designed to embed security into the organisation's DNA and align with strategic goals. Perfect for High-growth SMBs or those with compliance goals or security leadership buy-in.",
    features: [
      'Security Culture Assessment',
      'Executive Cybersecurity Briefing and Coaching',
      'Custom Video Content (Branded)',
      'Crisis Simulation Workshop (Tabletop Exercise)',
      'Security Policy Consulting (Human-Focused)',
      'Cyber Maturity Roadmap and Strategy Planning',
      'Ongoing Security Culture Campaigns (12-month plan)',
      'Quarterly Analytics + Strategy Reviews',
    ],
    callToAction: 'Transform Culture',
    href: '/packages/culturelock',
    popular: false,
  },
];

// Hero section content
export const HERO_CONTENT = {
  title: 'Empowering Humans. Protecting Businesses.',
  subtitle: 'Custom cyber security awareness training built for humans, not robots.',
  description:
    'NMCYBER is a leading Cyber Security Awareness and Human Risk Management (HRM) provider. We deliver custom cyber security awareness training programs that are tailored to your roles and risk levels. We make security a daily mindset, empowering your team to become your strongest line of defence against cyber threats. We also offer a wide range of other cyber security services to protect your business.',
  cta: {
    primary: 'Book a Free Strategy Call Today',
    secondary: 'Download Free Cybersecurity Checklist',
    secondaryMobile: 'Get Checklist',
    primaryHref: '/contact-us',
    secondaryHref: '/resources',
  },
  trustedBy: 'Trusted by 3,200+ partners',
  partners: [
    { name: 'SOPHOS', logo: '/images/sophos.svg' },
    { name: 'CA ANZ', logo: '/images/chartere-accountants-australia-logo-2-1024x236_1.svg' },
    { name: 'Huntress', logo: '/images/huntress_security.svg' },
    { name: 'Proofpoint', logo: '/images/Proofpoint_R_Logo-2048x417.svg' },
  ],
};

export const PRODUCTS_ALT_CONTENT = {
  badge: 'Our Product • CyberSec Launchpad',
  heading: 'Launch Real-World Cyber Skills',
  subheading:
    'Go beyond theory with structured cybersecurity programmes and an interactive training platform built for modern defenders.',
  cta: {
    primary: 'Explore Programmes',
    primaryHref: 'https://cyberseclaunchpad.com/programmes',
    secondary: 'Open Platform',
    secondaryHref: 'https://platform.cyberseclaunchpad.com',
  },
  features: [
    {
      id: 'programmes',
      shortLabel: 'Programmes',
      title: 'Structured Career Programmes',
      description:
        'Guided pathways designed to take learners from core fundamentals to job-ready cybersecurity proficiency.',
      icon: 'graduation',
      url: 'https://cyberseclaunchpad.com/programmes',
      displayUrl: 'cyberseclaunchpad.com/programmes',
      image: '/images/launchpad-programmes.webp',
    },
    {
      id: 'platform',
      shortLabel: 'Platform',
      title: 'Interactive Learning Platform',
      description:
        'Track progress, complete hands-on modules, and build practical muscle memory inside a dedicated portal.',
      icon: 'laptop',
      url: 'https://platform.cyberseclaunchpad.com',
      displayUrl: 'platform.cyberseclaunchpad.com',
      image: '/images/launchpad-platform.webp',
    },
    {
      id: 'readiness',
      shortLabel: 'Readiness',
      title: 'Practical Cyber Readiness',
      description:
        'Scenario-driven training that translates directly into confident threat detection and everyday defence.',
      icon: 'shield',
      url: 'https://cyberseclaunchpad.com/programmes',
      displayUrl: 'cyberseclaunchpad.com/programmes',
      image: '/images/launchpad-readiness.webp',
    },
  ],
};

// Why Us content
export const WHY_US_CONTENT = {
  heading: 'Why Human-Centric Cybersecurity?',
  subheading:
    'Your security is only as strong as your least aware employee, we turn everyday staff into active cyber defenders.',
  stats: [
    {
      value: '62%',
      label: 'of breaches involved the human element',
      sourceLabel: 'Verizon 2026 DBIR',
      sourceUrl: 'https://www.verizon.com/business/resources/reports/dbir/',
    },
    {
      value: '48%',
      label: 'of breaches involved ransomware',
      sourceLabel: 'Verizon 2026 DBIR',
      sourceUrl: 'https://www.verizon.com/business/resources/reports/dbir/',
    },
  ],
  cards: [
    {
      title: 'Human-First Defence',
      description: 'Tech alone fails when people click. We strengthen your frontline.',
      icon: 'shield',
    },
    {
      title: 'Zero Boring Slides',
      description: 'Interactive, real-world scenarios that replace check-the-box compliance.',
      icon: 'zap',
    },
    {
      title: 'Role-Based Training',
      description: 'Tailored modules built for how your specific SMB team actually works.',
      icon: 'users',
    },
    {
      title: 'Defender Mindset',
      description: 'Lasting behavioural habits that stop threats before they escalate.',
      icon: 'brain',
    },
  ],
};

export const HOME_WHY_NMCYBER = {
  label: 'Why NMCyber',
  title: 'Cyber security awareness training for everyday decisions',
  pillars: [
    {
      id: 'discover',
      name: 'Discover',
      description:
        'We look at how your people handle security decisions and where the next step feels unclear.',
    },
    {
      id: 'transform',
      name: 'Transform',
      description:
        'Your team practises those decisions with scenarios drawn from the work they do.',
    },
    {
      id: 'thrive',
      name: 'Thrive',
      description:
        'We help your team turn what they practise into routines they can use when work gets busy.',
    },
  ],

  // Temporary example for the design preview, pending an approved client story.
  scenario: {
    label: 'Illustrative scenario',
    status: 'AI-generated draft',
    title: 'When a supplier changes bank details',
    steps: [
      {
        label: 'The challenge',
        detail:
          'A supplier emails new bank details just before a payment run. The finance team needs a clear way to check the request.',
      },
      {
        label: 'The session',
        detail:
          'Staff walk through the request together, practise calling the supplier on a known number and agree who can put the payment on hold.',
      },
      {
        label: 'The takeaway',
        detail: 'A short verification checklist the team can keep beside its payment approvals.',
      },
    ],
  },
} as const;

// Pricing plans content
export const PRICING_PLANS = {
  title: 'Packages for Everyone',
  plans: [
    {
      name: 'CYBERSPARK (STARTER)',
      bestFor: 'Small teams starting out',
      price: '$9',
      frequency: '/mo',
      features: ['Awareness training', 'Hygiene', '1 phishing test'],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'CULTURELOCK (PREMIUM)',
      bestFor: 'Culture-first or compliance-driven',
      price: '$29',
      frequency: '/mo',
      features: ['Custom content', 'Policy support', 'Analytics', 'Consulting'],
      cta: 'Get Started',
      popular: true,
    },
    {
      name: 'HUMANSHIELD (PRO)',
      bestFor: 'Growing businesses',
      price: '$19',
      frequency: '/mo',
      features: ['Role-based training', 'Champions', 'Microlearning'],
      cta: 'Get Started',
      popular: false,
    },
  ],
  compareText: 'Contact us to get a Custom Quote',
};

// Free resources content
export const FREE_RESOURCES = {
  title: 'Free Resources',
  resources: [
    {
      id: 1,
      title: '10 Cyber Traps SMBs Fall For (and How to Prevent them)',
      description:
        'Engaging, scenario-based sessions are designed to make security second nature for your  team. Delivered live, virtually, or as eLearning.',
      icon: 'Laptop',
      image: '/images/cybersecurity_desktop.png',
      downloadUrl: '/resources/cybersecurity-traps-guide.pdf',
      featured: true,
    },
    {
      id: 2,
      title: 'Free Cybersecurity Culture Checklist',
      icon: '/images/pdf_icon.svg',
      type: 'Checklist',
      downloadUrl: '/resources/FreeCybersecurityCultureChecklist.pdf',
    },
    {
      id: 3,
      title: 'Interactive Team Risk Quiz',
      icon: '/images/doc_icon.svg',
      type: 'Quiz',
      downloadUrl: '/resources/team-risk-quiz.pdf',
    },
  ],
};

// Testimonials content
export const TESTIMONIALS = {
  title: 'What Our Clients Say',
  testimonials: [
    {
      id: 1,
      text: 'NMCYBER helped us reduce phishing clicks by 83% in 6 months. Our team loved the training!',
      author: 'IT Manager, NextGen Technologies',
      leftcomma: '/images/leftcomma.png',
      rightcomma: '/images/rightcomma.png',
    },
    {
      id: 2,
      text: 'NMCYBER helped us go from constant phishing click rates to near-zero in 3 months. The team enjoyed the training, and they benefited.',
      author: 'Managing Director, AccuTech Co.',
      leftcomma: '/images/leftcomma.png',
      rightcomma: '/images/rightcomma.png',
    },
  ],
  backgroud1: '/images/map.svg',
};

// Contact form content
export const CONTACT_FORM = {
  heading: 'Your enquiry',
  title: 'What’s your next security challenge?',
  description: 'Tell us what you need help with, or contact our team directly.',
  optional: 'Optional',
  formCta: 'Continue via email',
  draftHint:
    'Send your enquiry from your email app. If it didn’t open, use the email address on this page.',
  sendCta: 'Send enquiry',
  sending: 'Sending…',
  sendError: 'We couldn’t send your enquiry. Please try again or email us directly.',
  success: {
    heading: 'Thanks for getting in touch. Your enquiry has been sent.',
    nextHeading: 'What happens next',
    review:
      'We’ll review your enquiry and get back to you to discuss how we can help. If we need more details, we’ll ask when we reply.',
    proposal:
      'If a paid service is a good fit, we’ll confirm the scope, timing and price before you decide whether to go ahead.',
  },
  fields: [
    {
      name: 'name',
      label: 'Name',
      placeholder: 'Your name',
      type: 'text',
      autoComplete: 'name',
      error: 'Please enter your name.',
    },
    {
      name: 'email',
      label: 'Email address',
      placeholder: 'you@example.com',
      type: 'email',
      autoComplete: 'email',
      error: 'Please enter a valid email address.',
    },
    {
      name: 'organisation',
      label: 'Organisation',
      placeholder: 'Your organisation',
      type: 'text',
      autoComplete: 'organization',
    },
    {
      name: 'service',
      label: 'I would like help with',
      placeholder: 'Choose an option',
      type: 'select',
      error: 'Please choose what you need help with.',
    },
    {
      name: 'message',
      label: 'What would you like to achieve',
      placeholder: 'Tell us what is happening, what you need and any deadline.',
      type: 'textarea',
      error: 'Please add a short description of what you need.',
    },
    {
      name: 'phone',
      label: 'Phone number',
      placeholder: 'Include your country code',
      type: 'tel',
      autoComplete: 'tel',
    },
    {
      name: 'timing',
      label: 'Preferred timing',
      placeholder: 'Let us know if a date matters',
      type: 'text',
    },
  ],
  services: [
    'Help choosing a service',
    ...SERVICE_DIRECTORY.services.map(({ enquiryOption }) => enquiryOption),
    'AI risk and governance',
    'Incident readiness exercise',
    'Digital forensics and investigation',
    'Ongoing advisory',
    'Education partnership',
    'READYScore review',
    'Products and tools',
    'CyberSec LaunchPad live missions',
    'Learning programs and pathways',
    'Career readiness support',
    'Executive publication',
    'Something else',
  ],
} as const;

// SEO keywords by page
export const SEO_KEYWORDS = {
  home: [
    'cybersecurity training',
    'human-centric cybersecurity',
    'SMB cybersecurity',
    'security awareness training',
    'employee cyber training',
    'phishing simulation',
    'cybersecurity for small business',
  ],
  services: [
    'cybersecurity services',
    'security awareness programs',
    'phishing testing',
    'role-based cyber training',
    'security culture development',
  ],
  products: [
    'cybersecurity products',
    'phishing simulation platform',
    'cyber awareness toolkit',
    'security training modules',
    'microlearning cybersecurity',
  ],
  about: [
    'cybersecurity consultants',
    'human-centric security experts',
    'SMB security specialists',
    'cybersecurity training company',
  ],
};

// About Us Page content
export const ABOUT_US = {
  subtitle: 'WHO WE ARE',
  title: 'Good advice should make the next decision easier.',
  intro:
    'NMCYBER is a Western Australian cybersecurity business. We help organisations understand their exposure, improve everyday security and prepare for incidents.',
  video: {
    title: 'Watch Our Team in Action',
    url: 'https://www.youtube-nocookie.com/embed/6oqU4zANZf8?rel=0&playsinline=1&vq=hd480',
  },
  leadership: {
    heading: 'Led by Dr Nickson M. Karie',
    paragraph1:
      'Our work draws on more than 20 years across cybersecurity practice, research and teaching. That experience connects technical investigation with the ability to explain findings and help people apply them.',
    paragraph2:
      'We work with business owners, leaders and teams who need a clearer answer to a practical problem. That might mean assessing a system, reviewing a policy, investigating evidence or designing training around the decisions staff face.',
    pillars: [
      {
        title: 'System Assessment',
        detail: 'Understanding exposure across your environment',
      },
      {
        title: 'Policy Review',
        detail: 'Clearer instructions aligned with how teams work',
      },
      {
        title: 'Evidence Investigation',
        detail: 'Technical investigation with plain language findings',
      },
      {
        title: 'Practical Training',
        detail: 'Built around the real decisions staff face',
      },
    ],
  },
  connections: {
    heading: 'Why the work connects',
    closing:
      'We look for those connections so the agreed work remains useful after the engagement.',
    items: [
      {
        id: 'policy',
        label: 'Policy Review',
        finding: 'A policy review may reveal that staff need clearer instructions.',
      },
      {
        id: 'workshop',
        label: 'Workshop',
        finding: 'A workshop may show that the reporting process is difficult to use.',
      },
      {
        id: 'investigation',
        label: 'Investigation',
        finding:
          'An investigation may identify a change that should become part of the next exercise.',
      },
    ],
  },
  peopleApproach: {
    heading: 'Our approach to people',
    description:
      'We ask how the work happens, where decisions become difficult and what support people need. Training and procedures should help staff act and report concerns with a clear understanding of their responsibilities.',
  },
  launchpad: {
    heading: 'CyberSec LaunchPad',
    description:
      'CyberSec LaunchPad brings guided technical practice, mentorship and career support into the business. It helps learners connect the task in the lab to the explanation a workplace needs.',
    ctaLabel: 'Explore CyberSec LaunchPad',
    ctaHref: LAUNCHPAD_URL,
  },
  audience: {
    heading: 'Who we work with',
    description:
      'Our audience includes small and medium businesses, professional service firms, community organisations, education providers and leadership teams. We also support students, graduates, career switchers and early career professionals through LaunchPad.',
  },
  closingBanner: {
    heading: 'Tell us the decision you need help making',
    description: 'We will discuss the problem first, then the work that could help.',
  },
} as const;

// Products Page content
export const PRODUCTS_PAGE = {
  hero: {
    subtitle: 'PRODUCTS',
    title: 'NMCYBER Products',
    description:
      'NMCYBER offers a suite of human-centric cybersecurity products designed specifically for small and medium businesses. Our products are built to educate, empower, and enable your workforce to proactively defend against cyber threats with confidence.',
  },
  lineup: {
    title: 'Our Product Lineup',
    products: [
      {
        id: 'cyber-awareness-toolkit',
        title: 'Cyber Awareness Toolkit',
        description:
          'An all-in-one package of posters, infographics, email templates, and security reminders designed to keep cybersecurity top-of-mind across your organisation.',
        icon: '/images/cyber-awareness-toolkit.svg',
        linkText: 'Read More →',
        linkHref: '/products/cyber-awareness-toolkit',
      },
      {
        id: 'phishing-simulation-platform',
        title: 'Phishing Simulation Platform',
        description:
          'A user-friendly platform that lets you run customised phishing simulations and track employee responses. Identify risk areas and train staff in real-time.',
        icon: '/images/phishing.svg',
        linkText: 'Read More →',
        linkHref: '/products/phishing-simulation-platform',
      },
      {
        id: 'microlearning-email-series',
        title: 'Microlearning Email Series',
        description:
          "Deliver continuous cybersecurity education straight to your team's inbox. Each series includes digestible lessons, interactive prompts, and behaviour nudges.",
        icon: '/images/email.svg',
        linkText: 'Read More →',
        linkHref: '/products/microlearning-email-series',
      },
      {
        id: 'role-based-learning-modules',
        title: 'Role-Based Learning Modules',
        description:
          'Targeted training for different departments—Finance, HR, IT, Customer Service—so every team member learns what matters most for their role.',
        icon: '/images/video-marketing.svg',
        linkText: 'Read More →',
        linkHref: '/products/role-based-learning-modules',
      },
      {
        id: 'behavioural-analytics-dashboard',
        title: 'Behavioural Analytics Dashboard',
        description:
          'A centralised platform that provides visibility into user progress, training effectiveness, and human risk levels across your business.',
        icon: '/images/dashboard.svg',
        linkText: 'Read More →',
        linkHref: '/products/behavioural-analytics-dashboard',
      },
      {
        id: 'branded-cybersecurity-content-packs',
        title: 'Branded Cybersecurity Content Packs',
        description:
          "Customised awareness materials branded to your organisation's look and feel. Includes banners, videos, printable guides, and digital assets.",
        icon: '/images/antivirus.svg',
        linkText: 'Read More →',
        linkHref: '/products/branded-cybersecurity-content-packs',
      },
      {
        id: 'nmcyber-academy-access',
        title: 'NMCYBER Academy Access',
        description:
          'On-demand access to our full range of interactive courses, learning paths, and simulations through NMCYBER Academy. Scalable for teams of all sizes.',
        icon: '/images/school.svg',
        linkText: 'Read More →',
        linkHref: '/products/nmcyber-academy-access',
      },
    ],
  },
  whyChoose: {
    title: 'Why Choose NMCYBER Products?',
    points: [
      'Designed for non-technical users—simple, clear, and effective',
      'Focused on changing behaviour, not just delivering information',
      'Ready-to-use and easy to deploy within SMB environments',
      'Supported by expert consultation and customisation options',
    ],
    video: {
      title: 'Watch Our Products in Action',
      url: 'https://www.youtube-nocookie.com/embed/6oqU4zANZf8?rel=0&playsinline=1&vq=hd480',
    },
  },
  cta: {
    subtitle: 'CONTACT US',
    title: 'Ready to Equip Your Team?',
    description:
      "Explore our products to find the perfect fit for your team's needs. Whether you're building a culture of cybersecurity from scratch or upgrading your existing efforts, NMCYBER has the tools to help.",
    email: '/images/blue-email.svg',
    contactText: 'Contact us at info@nmcyber.com.au to request a product demo or pricing.',
    background1: '/images/Looper2.svg',
    background2: '/images/chatbot.svg',
  },
};

// Services Page content
export const SERVICES_PAGE = {
  servicesHero: {
    subtitle: 'Services',
    backgroundHero: '/images/hero-bg.svg',
    backgroundBinary: '/images/binary.svg',
    title: 'Securing your systems and your people',
    description:
      'Find out where your organisation is exposed and help your team make safer decisions.',
    action: 'Explore our services',
  },
};

// Resources Page content
export const RESOURCES_PAGE = {
  resourcesHero: {
    subtitle: 'RESOURCES',
    title: 'NMCYBER Resources',
    description:
      'Welcome to the NMCYBER Resources Hub, your go-to destination for practical, people-first cybersecurity tools and insights. Our mission is to empower small and medium businesses with the knowledge and resources they need to strengthen their human firewall and build lasting cyber resilience.',
    backgroundHero: '/images/hero-bg.svg',
    backgroundBinary: '/images/binary.svg',
  },
  availableResources: {
    title: 'Available Resources',
    resources: [
      {
        id: 1,
        title: 'Cyber Risk Checklists',
        description:
          'Easy-to-use checklists that help you assess and address key cybersecurity risks in your organisation. Perfect for quick audits or internal reviews.',
        icon: '/images/checklist.svg',
        items: [
          'Human Risk Assessment Checklist',
          'Remote Work Cyber Hygiene Checklist',
          'Phishing Readiness Scorecard',
        ],
      },
      {
        id: 2,
        title: 'Awareness Quizzes & Challenges',
        description:
          'Engage your team with interactive cybersecurity quizzes and knowledge checks. Designed to reinforce key concepts in a fun and practical way.',
        icon: '/images/dart.svg',
        items: [
          '5-Minute Phishing Awareness Quiz',
          'Monthly Cyber Behaviour Challenge',
          'Password Strength Self-Test',
        ],
      },
      {
        id: 3,
        title: 'Free Microlearning Series',
        description:
          'Bite-sized training delivered over email or intranet to keep awareness sharp and continuous. Each series focuses on real-world behaviours and common threats.',
        icon: '/images/chapter.svg',
        items: [
          '5-Day Human Firewall Mini-Course',
          'Security Culture Starter Series',
          'Executive Cyber Habits Toolkit',
        ],
      },
      {
        id: 4,
        title: 'Templates & Toolkits',
        description:
          'Plug-and-play tools to help you implement strong cybersecurity practices without needing a technical background.',
        icon: '/images/template.svg',
        items: [
          'Cybersecurity Policy Templates (SMB-friendly)',
          'Incident Response Communication Template',
          'Monthly Security Awareness Campaign Toolkit',
        ],
      },
    ],
  },
  howToUseResources: {
    title: 'How to Use These Resources?',
    description:
      'All ABC-CYBER resources are built to be practical, easy to understand, and ready to deploy. Use them to complement our training programs, kickstart internal conversations, or build new initiatives around human-centric security.',
    shieldIcon: '/images/shield-check.png',
    looperIcon: '/images/looper.svg',
  },
  contactUs: {
    subtitle: 'CONTACT US',
    title: 'Get More from NMCYBER',
    description:
      'Looking for custom resources for your industry, team, or security goals? We offer personalised toolkits, awareness campaigns, and learning paths tailored to your business.',
    email: 'info@nmcyber.com.au',
    ctaText:
      'Contact us at info@nmcyber.com.au to learn more or request access to premium resources.',
    icon: '/images/chatbot.svg',
  },
};

// Academy page content
export const ACADEMY = {
  title: 'NMCYBER Academy',
  description: {
    paragraph1:
      "We're building something amazing! NMCYBER Academy will be your comprehensive learning hub for cybersecurity awareness and training.",
    paragraph2:
      'Get ready for interactive courses, certifications, and hands-on learning experiences designed to transform your team into cyber defenders.',
  },
  badge: {
    text: 'Coming Soon',
  },
  features: [
    {
      id: 1,
      title: 'Interactive Courses',
      description: 'Engaging, scenario-based learning modules tailored to your role and industry.',
      icon: '/images/chapter.svg',
    },
    {
      id: 2,
      title: 'Progress Tracking',
      description:
        'Monitor your learning journey with detailed analytics and achievement tracking.',
      icon: '/images/dashboard.svg',
    },
  ],
  background: {
    heroBg: '/images/hero-bg.svg',
    binary: '/images/binary.svg',
    footerWave: '/images/footer_wave.svg',
  },
};

//404 page content
export const NOT_FOUND_PAGE = {
  title: 'Resource Not Found',
  notFoundImage: '/images/404-NotFound.png',
  brandLogo: '/images/NMCyber.svg',
  brandLogo2: '/images/NMCyber_OPT.svg',
  backgroundHero: '/images/hero-bg.svg',
  backgroundBinary: '/images/binary.svg',
  backgroundLooper: '/images/looper.svg',
};

// Site metadata for SEO - includes HTML title and meta tags
export const SITE_METADATA: Metadata = {
  metadataBase: new URL('https://nmcyber.com.au'),
  title: {
    default: 'NMCYBER | Human-Centric Cybersecurity Training for SMBs',
    template: `%s | NMCYBER`,
  },
  description:
    'NMCYBER helps Small and Medium Businesses transform employees into cyber-aware defenders through custom, human-centric cybersecurity training that builds real behavioral change.',
  keywords: [
    'cybersecurity training',
    'human-centric cybersecurity',
    'SMB security awareness',
    'cybersecurity for small business',
    'phishing simulation',
    'security culture',
    'cyber awareness',
    'employee security training',
    'cyber risk management',
    'human firewall',
  ],
  authors: [{ name: 'NMCYBER' }],
  creator: 'NMCYBER',
  publisher: 'NMCYBER',
  formatDetection: {
    email: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
    languages: {
      'en-AU': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://nmcyber.com.au',
    title: 'NMCYBER | Empowering Humans. Protecting Businesses.',
    description:
      'Custom Human-Centric Cybersecurity Training for Small and Medium Businesses. Transform your team into cyber-aware defenders.',
    siteName: 'NMCYBER',
    images: [
      {
        url: '/images/NMCyber.svg',
        width: 1200,
        height: 630,
        alt: 'NMCYBER - Human-Centric Cybersecurity',
      },
    ],
  },

  category: 'Cybersecurity',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code', // Replace with actual code from Google Search Console after production
  },
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'theme-color': '#086082',
  },
};
