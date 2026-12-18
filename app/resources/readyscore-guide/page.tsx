import GuideDetailPage, { type GuideDetailContent } from '@/components/resources/guide-detail-page';
import { createGuideMetadata } from '@/components/resources/guide-metadata';
import { guideRoutes } from '@/components/resources/guide-routes';
import { CONTACT_CTA_LINK } from '@/utils/constants';

export const metadata = createGuideMetadata({
  title: 'Free READYScore Phishing Risk Guide',
  description:
    'Request the free READYScore guide to explore phishing exposure, behaviour, awareness, reporting and business impact. Prepare a more useful risk discussion.',
  canonical: guideRoutes.readyScoreGuide,
});

const content: GuideDetailContent = {
  hero: {
    eyebrow: 'FREE GUIDE',
    heading: 'What is your awareness report leaving unexplained?',
    introduction:
      'The READYScore Phishing Risk Guide introduces five areas to examine when discussing how your organisation recognises and responds to phishing.',
  },
  contents: {
    heading: 'What the guide covers',
    items: [
      'The five dimensions of the READYScore framework.',
      'Questions about exposure, behaviour and reporting.',
      'Ways to use evidence in a leadership discussion.',
      'A starting checklist for reviewing your current arrangements.',
    ],
  },
  form: {
    heading: 'Get the READYScore guide by email',
    submitLabel: 'Email me the READYScore guide',
  },
  guidance: {
    heading: 'Read a score alongside its method',
    body: (
      <>
        The framework supports structured review.{' '}
        <strong>Any result depends on the evidence, scope and scoring method used.</strong>
      </>
    ),
    note: 'A READYScore result provides guidance for the review. It is not a certification or a guarantee of future behaviour.',
  },
  followUp: {
    heading: 'Want a review based on your organisation’s evidence?',
    description:
      'Tell us what you measure today and what your leadership team needs to understand.',
    primaryLink: { href: CONTACT_CTA_LINK.href, label: 'Discuss a READYScore review' },
  },
};

export default function ReadyScoreGuidePage() {
  return <GuideDetailPage content={content} guideId="readyscore-guide" />;
}
