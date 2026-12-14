import type { Metadata } from 'next';
import ReadinessQuestion from '@/components/resources/readiness-question';
import ResourceDetailHero from '@/components/resources/resource-detail-hero';
import LayoutContainer from '@/components/shared/layout-container';

export const metadata: Metadata = {
  title: 'Free Cyber Readiness Starter Check',
  description:
    'Use ten practical questions to identify a cybersecurity gap in your business. Record evidence, choose an owner and set a next action with this free tool.',
  alternates: { canonical: '/resources/cyber-readiness-starter-check' },
  robots: { index: false, follow: true },
};

export default function CyberReadinessStarterCheckPage() {
  return (
    <LayoutContainer className="[&_:is(a,input,textarea)]:scroll-mt-24">
      <ResourceDetailHero
        eyebrow="FREE BUSINESS TOOL"
        heading="Could your business keep working if your main email account failed?"
        introduction="Use this check with the person who looks after your technology. Mark each answer Yes, Partly, No or Unsure. Record the evidence behind the answer and choose one improvement to begin."
      />
      <section aria-labelledby="readiness-questions" className="mx-auto my-12 w-full max-w-3xl">
        <h2 id="readiness-questions" className="mb-6 text-2xl font-bold text-white sm:text-3xl">
          The questions
        </h2>
        <ReadinessQuestion
          number={1}
          question="Do essential accounts have more than a password protecting sign-in, such as an additional verification step?"
        />
      </section>
    </LayoutContainer>
  );
}
