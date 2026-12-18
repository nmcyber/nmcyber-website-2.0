import GuideDetailPage, { type GuideDetailContent } from '@/components/resources/guide-detail-page';
import { createGuideMetadata } from '@/components/resources/guide-metadata';
import { guideRoutes } from '@/components/resources/guide-routes';
import { CONTACT_CTA_LINK } from '@/utils/constants';

export const metadata = createGuideMetadata({
  title: 'Free AI and Cyber Risk Executive Briefing',
  description:
    'Request the free AI and Cyber Risk Ready Reckoner executive briefing. Prepare a leadership discussion about AI tools, accountability and cyber risk.',
  canonical: guideRoutes.aiCyberExecutiveBriefing,
});

const content: GuideDetailContent = {
  hero: {
    eyebrow: 'FREE EXECUTIVE BRIEFING',
    heading: 'Before the next AI decision, ask who owns the risk.',
    introduction:
      'The AI and Cyber Risk Ready Reckoner executive briefing introduces the questions behind responsible AI adoption and the wider publication available from NMCYBER.',
  },
  contents: {
    heading: 'Use it to open a leadership discussion',
    items: [
      'Which AI uses are approved, and what information do they involve?',
      'Who checks outputs and handles decisions when something goes wrong?',
      'What evidence should leadership receive about risk and progress?',
    ],
  },
  form: {
    heading: 'Get the briefing by email',
    submitLabel: 'Email me the briefing',
  },
  guidance: {
    heading: 'Explore the full executive publication',
    body: 'The full Ready Reckoner brings together governance material, risk worksheets, response playbooks and reporting templates.',
    note: 'Use the briefing to start a leadership discussion. A full assessment requires a review of your organisation’s own AI uses and oversight.',
  },
  followUp: {
    heading: 'Need to turn the discussion into decisions?',
    description:
      'Tell us the AI uses or oversight questions your leadership team needs to work through.',
    primaryLink: { href: CONTACT_CTA_LINK.href, label: 'Discuss AI readiness' },
  },
};

export default function AiCyberExecutiveBriefingPage() {
  return <GuideDetailPage content={content} guideId="ai-cyber-executive-briefing" />;
}
