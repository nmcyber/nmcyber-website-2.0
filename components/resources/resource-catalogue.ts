import {
  type LucideIcon,
  Mail,
  NotebookPen,
  Presentation,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { guideRoutes } from './guide-routes';

export type Resource = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  action: string;
  href?: string;
};

const guideAction = 'Email me the guide';

export const emailGuides = [
  {
    id: 'small-business-checklist',
    filename: 'small-business-cybersecurity-checklist.pdf',
    title: 'Small Business Cybersecurity Checklist',
    description:
      'A practical action plan for protecting accounts, preparing recovery routes and keeping useful incident records.',
    icon: ShieldCheck,
    action: guideAction,
    href: guideRoutes.smallBusinessChecklist,
  },
  {
    id: 'ai-cyber-executive-briefing',
    filename: 'ai-and-cyber-risk-executive-briefing.pdf',
    title: 'AI and Cyber Risk Executive Briefing',
    description:
      'An introduction to the governance and risk questions leaders should examine when adopting AI.',
    icon: Presentation,
    action: guideAction,
    href: guideRoutes.aiCyberExecutiveBriefing,
  },
  {
    id: 'safer-ai-workbook',
    filename: 'safer-ai-use-and-career-evidence-workbook.pdf',
    title: 'Safer AI Use and Career Evidence Workbook',
    description:
      'Five practical tools for verifying requests, setting boundaries for AI use and recording your own judgement.',
    icon: NotebookPen,
    action: guideAction,
    href: guideRoutes.saferAiWorkbook,
  },
  {
    id: 'readyscore-guide',
    filename: 'readyscore-phishing-risk-guide.pdf',
    title: 'READYScore Phishing Risk Guide',
    description:
      'Explore the framework’s five dimensions and the questions to bring to an awareness review.',
    icon: ShieldAlert,
    action: guideAction,
    href: guideRoutes.readyScoreGuide,
  },
] as const satisfies readonly (Resource & { href: string; filename: string })[];

export const resourceSections = [
  {
    headingId: 'guides-by-email-title',
    title: 'Get a guide by email',
    description: 'Practical cybersecurity guides for business owners, leaders and learners.',
    columns: 'md:grid-cols-2',
    actionIcon: Mail,
    resources: emailGuides,
  },
];
