import GuideDetailPage, { type GuideDetailContent } from '@/components/resources/guide-detail-page';
import { createGuideMetadata } from '@/components/resources/guide-metadata';
import { guideRoutes } from '@/components/resources/guide-routes';
import { CONTACT_CTA_LINK } from '@/utils/constants';

export const metadata = createGuideMetadata({
  title: 'Free Safer AI Use and Career Evidence Workbook',
  brand: 'LaunchPad',
  description:
    'Request five free worksheets for checking requests, deciding how to use AI, planning a pilot and recording evidence of your own judgement.',
  canonical: guideRoutes.saferAiWorkbook,
});

const content: GuideDetailContent = {
  hero: {
    eyebrow: 'FREE WORKBOOK',
    heading: 'AI can help with the task. You still need to explain the decision.',
    introduction:
      'Use five practical worksheets to check a request, set boundaries for AI use and record the judgement you contributed to the work.',
  },
  contents: {
    heading: 'The five tools',
    items: [
      'AI scam verification plan — choose a trusted route for checking a sensitive request.',
      'AI work decision card — review the information, rules, checks and final owner.',
      'AI-assisted work evidence log — record what you checked, corrected or rejected.',
      'Safe AI business pilot — define a limited use case, oversight and review.',
      'Interview answer and action plan — explain a real example and choose the next step.',
    ],
  },
  form: {
    heading: 'Get the workbook by email',
    submitLabel: 'Email me the workbook',
  },
  guidance: {
    heading: 'Choose the decision in front of you',
    body: (
      <>
        Complete the relevant worksheet using specific facts.{' '}
        <strong>Keep confidential information out of public tools</strong> and follow the rules set
        by your employer, institution or client. CyberSec LaunchPad is powered by NMCYBER.
      </>
    ),
  },
  followUp: {
    heading: 'Want help explaining your own contribution?',
    description:
      'Bring one piece of work and the checks you made. We can discuss how to turn it into credible career evidence.',
    primaryLink: { href: CONTACT_CTA_LINK.href, label: 'Discuss career support' },
    secondaryLink: { href: CONTACT_CTA_LINK.href, label: 'Discuss AI rules for my team' },
  },
};

export default function SaferAiWorkbookPage() {
  return <GuideDetailPage content={content} guideId="safer-ai-workbook" />;
}
