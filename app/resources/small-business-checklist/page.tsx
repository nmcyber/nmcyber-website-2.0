import GuideDetailPage, { type GuideDetailContent } from '@/components/resources/guide-detail-page';
import { createGuideMetadata } from '@/components/resources/guide-metadata';
import { guideRoutes } from '@/components/resources/guide-routes';
import { CONTACT_CTA_LINK } from '@/utils/constants';

export const metadata = createGuideMetadata({
  title: 'Free Small Business Cybersecurity Checklist',
  description:
    'Request a free cybersecurity checklist for small businesses and sole traders. Review account protection, recovery preparation and useful incident records.',
  canonical: guideRoutes.smallBusinessChecklist,
});

const content: GuideDetailContent = {
  hero: {
    eyebrow: 'FREE CHECKLIST',
    heading: 'If your business relies on one laptop and one email account, start here.',
    introduction:
      'Use the Small Business Cybersecurity Checklist to review everyday protection, prepare recovery routes and keep the information you would need during an incident.',
  },
  contents: {
    heading: 'Inside the checklist',
    items: [
      'Account, device and payment protection checks.',
      'Account recovery and backup preparation.',
      'A guide to recording actions during an incident.',
      'Recovery follow-up and an emergency contact card.',
    ],
  },
  form: {
    heading: 'Get the checklist by email',
    submitLabel: 'Email me the checklist',
  },
  guidance: {
    heading: 'Make it useful today',
    body: (
      <>
        Start with the first page and verify the arrangements you already have.{' '}
        <strong>Choose one gap, assign it to a person and set a completion date.</strong> Keep a
        protected copy of the contact card available outside your everyday computer.
      </>
    ),
    note: 'The checklist is general guidance. Your response to a real incident depends on what happened and the advice relevant to your business.',
  },
  followUp: {
    heading: 'Want help turning the gaps into a plan?',
    description:
      'We can discuss a risk review or a practical staff session around the issues you identified.',
    primaryLink: { href: CONTACT_CTA_LINK.href, label: 'Discuss my next step' },
  },
};

export default function SmallBusinessChecklistPage() {
  return <GuideDetailPage content={content} guideId="small-business-checklist" />;
}
