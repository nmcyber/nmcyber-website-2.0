import {
  ArrowUpRight,
  ClipboardCheck,
  CreditCard,
  FlaskConical,
  ListChecks,
  ListTree,
  type LucideIcon,
  Mail,
  NotebookPen,
  Presentation,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';

export type Resource = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  action: string;
  href?: string;
};

const tools: Resource[] = [
  {
    id: 'cyber-readiness-starter-check',
    title: 'Cyber Readiness Starter Check',
    description:
      'Work through ten questions about the arrangements your business relies on. Choose one gap to address and give it an owner.',
    icon: ClipboardCheck,
    action: 'Use the readiness check',
  },
  {
    id: 'payment-change-verification',
    title: 'Payment Change Verification Card',
    description:
      'Use a repeatable check before approving a request to change payment details. Record the verification route and decision.',
    icon: CreditCard,
    action: 'Use the payment verification card',
  },
  {
    id: 'policy-review-preparation',
    title: 'Policy Review Preparation Checklist',
    description:
      'Gather the documents, owners and evidence needed to make your policy review more useful.',
    icon: ListChecks,
    action: 'Prepare for a policy review',
  },
  {
    id: 'ai-use-inventory',
    title: 'AI Use Inventory',
    description:
      'List the AI tools used for work, the information involved and the person who checks the result.',
    icon: ListTree,
    action: 'Use the AI inventory',
  },
  {
    id: 'lab-evidence-starter',
    title: 'Lab Evidence Starter',
    description:
      'Turn a completed lab into a clear explanation of the task, checks, evidence and conclusion.',
    icon: FlaskConical,
    action: 'Use the lab evidence template',
  },
];

const guideAction = 'Email me the guide';

const guides: Resource[] = [
  {
    id: 'small-business-checklist',
    title: 'Small Business Cybersecurity Checklist',
    description:
      'A practical action plan for protecting accounts, preparing recovery routes and keeping useful incident records.',
    icon: ShieldCheck,
    action: guideAction,
    href: '/resources/small-business-checklist',
  },
  {
    id: 'ai-cyber-executive-briefing',
    title: 'AI and Cyber Risk Executive Briefing',
    description:
      'An introduction to the governance and risk questions leaders should examine when adopting AI.',
    icon: Presentation,
    action: guideAction,
  },
  {
    id: 'safer-ai-workbook',
    title: 'Safer AI Use and Career Evidence Workbook',
    description:
      'Five practical tools for verifying requests, setting boundaries for AI use and recording your own judgement.',
    icon: NotebookPen,
    action: guideAction,
  },
  {
    id: 'readyscore-guide',
    title: 'READYScore Phishing Risk Guide',
    description:
      'Explore the framework’s five dimensions and the questions to bring to an awareness review.',
    icon: ShieldAlert,
    action: guideAction,
  },
];

export const resourceSections = [
  {
    headingId: 'read-and-use-title',
    title: 'Read and use now',
    description: 'Online tools coming soon.',
    columns: 'sm:grid-cols-2 lg:grid-cols-3',
    actionIcon: ArrowUpRight,
    resources: tools,
  },
  {
    headingId: 'guides-by-email-title',
    title: 'Get a guide by email',
    description: 'Email delivery coming soon.',
    columns: 'md:grid-cols-2',
    actionIcon: Mail,
    resources: guides,
  },
];
