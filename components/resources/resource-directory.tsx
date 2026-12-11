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
import CardIcon from '@/components/shared/card-icon';
import { ctaHalo } from '@/components/shared/cta-styles';
import LayoutContainer from '@/components/shared/layout-container';

type Resource = {
  title: string;
  description: string;
  icon: LucideIcon;
  action: string;
};

const tools: Resource[] = [
  {
    title: 'Cyber Readiness Starter Check',
    description:
      'Work through ten questions about the arrangements your business relies on. Choose one gap to address and give it an owner.',
    icon: ClipboardCheck,
    action: 'Use the readiness check',
  },
  {
    title: 'Payment Change Verification Card',
    description:
      'Use a repeatable check before approving a request to change payment details. Record the verification route and decision.',
    icon: CreditCard,
    action: 'Use the payment verification card',
  },
  {
    title: 'Policy Review Preparation Checklist',
    description:
      'Gather the documents, owners and evidence needed to make your policy review more useful.',
    icon: ListChecks,
    action: 'Prepare for a policy review',
  },
  {
    title: 'AI Use Inventory',
    description:
      'List the AI tools used for work, the information involved and the person who checks the result.',
    icon: ListTree,
    action: 'Use the AI inventory',
  },
  {
    title: 'Lab Evidence Starter',
    description:
      'Turn a completed lab into a clear explanation of the task, checks, evidence and conclusion.',
    icon: FlaskConical,
    action: 'Use the lab evidence template',
  },
];

const guides: Resource[] = [
  {
    title: 'Small Business Cybersecurity Checklist',
    description:
      'A practical action plan for protecting accounts, preparing recovery routes and keeping useful incident records.',
    icon: ShieldCheck,
    action: 'Email me the guide',
  },
  {
    title: 'AI and Cyber Risk Executive Briefing',
    description:
      'An introduction to the governance and risk questions leaders should examine when adopting AI.',
    icon: Presentation,
    action: 'Email me the guide',
  },
  {
    title: 'Safer AI Use and Career Evidence Workbook',
    description:
      'Five practical tools for verifying requests, setting boundaries for AI use and recording your own judgement.',
    icon: NotebookPen,
    action: 'Email me the guide',
  },
  {
    title: 'READYScore Phishing Risk Guide',
    description:
      'Explore the framework’s five dimensions and the questions to bring to an awareness review.',
    icon: ShieldAlert,
    action: 'Email me the guide',
  },
];

function ResourceCard({
  resource,
  actionIcon: ActionIcon,
}: {
  resource: Resource;
  actionIcon: LucideIcon;
}) {
  return (
    <article className="group flex flex-col gap-4 rounded-4xl border border-accent/25 bg-accent/[0.06] p-5 hover:border-accent/70 hover:shadow-[0_0_20px_-4px_var(--color-accent)] motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-in-out sm:p-6">
      <div className="flex items-center gap-4">
        <CardIcon icon={resource.icon} />
        <h3 className="font-[family-name:var(--font-poppins)] text-base font-bold tracking-tight text-cyan-100 sm:text-lg">
          {resource.title}
        </h3>
      </div>
      <p className="text-base leading-relaxed text-cyan-200/80">{resource.description}</p>
      <button
        type="button"
        disabled
        className={`mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-accent/25 bg-accent/[0.06] px-4 text-left text-sm font-semibold text-cyan-100/70 ${ctaHalo}`}
      >
        {resource.action}
        <ActionIcon aria-hidden="true" className="size-4 shrink-0" />
      </button>
    </article>
  );
}

export default function ResourceDirectory() {
  return (
    <>
      <section aria-labelledby="read-and-use-title" className="px-0">
        <LayoutContainer>
          <h2 id="read-and-use-title" className="gradient-heading2 text-center">
            Read and use now
          </h2>
          <p className="mt-3 text-center text-cyan-200/80">Online tools coming soon.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((resource) => (
              <ResourceCard key={resource.title} resource={resource} actionIcon={ArrowUpRight} />
            ))}
          </div>
        </LayoutContainer>
      </section>
      <section aria-labelledby="guides-by-email-title" className="px-0">
        <LayoutContainer>
          <h2 id="guides-by-email-title" className="gradient-heading2 text-center">
            Get a guide by email
          </h2>
          <p className="mt-3 text-center text-cyan-200/80">Email delivery coming soon.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {guides.map((resource) => (
              <ResourceCard key={resource.title} resource={resource} actionIcon={Mail} />
            ))}
          </div>
        </LayoutContainer>
      </section>
    </>
  );
}
