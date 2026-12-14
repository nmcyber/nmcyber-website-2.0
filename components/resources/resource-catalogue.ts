import {
  ArrowUpRight,
  ClipboardCheck,
  CreditCard,
  FlaskConical,
  ListChecks,
  ListTree,
  type LucideIcon,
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
    href: '/resources/cyber-readiness-starter-check',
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

export const resourceSections = [
  {
    headingId: 'read-and-use-title',
    title: 'Read and use now',
    description: 'Try the Cyber Readiness Starter Check. More tools are coming soon.',
    columns: 'sm:grid-cols-2 lg:grid-cols-3',
    actionIcon: ArrowUpRight,
    resources: tools,
  },
];
