import type { SERVICE_DIRECTORY } from '@/utils/constants';

export type ServiceSection = {
  title: string;
  body?: string;
  items?: string[];
  cards?: { title: string; body: string }[];
  ordered?: boolean;
  formats?: string[];
};

export type ServiceDetail = {
  seoTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  intro: string;
  action: string;
  sections: ServiceSection[];
  faqs: { question: string; answer: string }[];
  related?: { label: string; href: string };
  closing: { title: string; body: string; action: string };
};

type ServiceSlug = (typeof SERVICE_DIRECTORY.services)[number]['slug'];

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  'vulnerability-assessments': {
    seoTitle: 'Vulnerability Assessments | NMCYBER',
    description:
      'Find weaknesses in agreed systems and applications. Get a prioritised vulnerability report with evidence and practical remediation guidance from NMCYBER.',
    eyebrow: 'VULNERABILITY ASSESSMENTS',
    title: 'Know which weaknesses deserve attention first.',
    intro:
      'An outdated application or an exposed service can be easy to miss. We assess the systems in your agreed scope and help you turn the findings into a manageable plan.',
    action: 'Request an assessment',
    sections: [
      {
        title: 'A useful starting point when',
        items: [
          'You need a clearer view of weaknesses across your systems.',
          'Your IT team has a long list of issues and needs help setting priorities.',
          'A customer is asking how you check your security.',
          'You want to review an environment after a significant change.',
        ],
      },
      {
        title: 'What we do',
        body: 'We agree the systems and applications to assess, the access required and any operational limits. We review the findings, explain their relevance to your business and recommend remediation. Follow-up verification can be included in the agreed work.',
      },
      {
        title: 'What you receive',
        items: [
          'An explanation of the assessment scope and approach.',
          'Findings with supporting evidence and clear priorities.',
          'Practical recommendations your technical team can work through.',
          'A management summary explaining the business concerns.',
        ],
      },
      {
        title: 'How this helps',
        body: 'Your team can spend less time sorting through findings and more time addressing the weaknesses that matter. Management gets a clearer basis for assigning resources and tracking the agreed improvements.',
      },
      {
        title: 'For example',
        body: 'You may have several applications and limited time to update them. An assessment can show which findings need investigation first and which remediation steps should be planned with the people responsible for those systems.',
      },
    ],
    faqs: [
      {
        question: 'Is this the same as penetration testing?',
        answer:
          'They answer different questions. A vulnerability assessment identifies and prioritises weaknesses. Penetration testing examines whether weaknesses can be exploited within an agreed scope. We can help you decide which question needs answering.',
      },
      {
        question: 'Will you fix everything you find?',
        answer:
          'The assessment provides findings and recommendations. Remediation work and follow-up checks are included only where agreed in the scope.',
      },
      {
        question: 'What do you need from us to quote?',
        answer:
          'Tell us the broad environment, your reason for the assessment and any deadline. We will confirm the detailed targets and access arrangements during scoping.',
      },
    ],
    related: {
      label: 'Compare penetration testing',
      href: '/services/penetration-testing',
    },
    closing: {
      title: 'Give your team a clearer starting point',
      body: 'Tell us what you need assessed and why. We will discuss a scope that answers your business question.',
      action: 'Request an assessment',
    },
  },
  'penetration-testing': {
    seoTitle: 'Penetration Testing Services | NMCYBER',
    description:
      'Understand how weaknesses could affect your business through controlled, authorised penetration testing. Receive evidence and practical recommendations.',
    eyebrow: 'PENETRATION TESTING',
    title: 'If someone found a weakness, how far could they get?',
    intro:
      'A penetration test examines whether weaknesses can be exploited and what access or impact could follow. We test within agreed boundaries and explain what the findings mean for your business.',
    action: 'Discuss a penetration test',
    sections: [
      {
        title: 'When testing can help',
        body: 'You may be preparing for a customer assurance review, making a significant system change or checking whether important controls work as expected. We start by defining the question the test needs to answer.',
      },
      {
        title: 'Controlled testing with a clear scope',
        body: 'Before testing begins, we agree the targets, written authority, timing, permitted techniques and escalation contacts. The scope also identifies operational limits and activities that need separate approval.',
      },
      {
        title: 'What you receive',
        items: [
          'The scope, approach and limits of the test.',
          'Documented findings and evidence of successful attack paths where identified.',
          'An explanation of the potential business impact.',
          'Recommendations for remediation and a discussion of priorities.',
        ],
        body: 'Retesting can be arranged to assess whether completed fixes address the original findings.',
      },
      {
        title: 'A finding your team can explain',
        body: 'Knowing that a weakness exists is one part of the decision. Understanding the access it allowed during the test can help your team explain why the fix deserves attention and how to verify the change.',
      },
    ],
    faqs: [
      {
        question: 'Does a test guarantee that our systems are secure?',
        answer:
          'No. The results reflect the agreed targets, methods and testing period. We explain those limits alongside the findings.',
      },
      {
        question: 'Will testing interrupt our business?',
        answer:
          'We discuss operational risk and scheduling before the work begins. The proposal sets the testing boundaries and the process for handling unexpected effects.',
      },
      {
        question: 'Do we need a vulnerability assessment first?',
        answer:
          'That depends on your objective and environment. Tell us what assurance you need and we will discuss the appropriate scope.',
      },
    ],
    related: {
      label: 'Explore vulnerability assessments',
      href: '/services/vulnerability-assessments',
    },
    closing: {
      title: 'Test the question that matters to your business',
      body: 'Tell us what you need to understand, the systems involved and the deadline. We will work with you to define the testing scope.',
      action: 'Discuss a penetration test',
    },
  },
  'threat-and-risk-assessments': {
    seoTitle: 'Cyber Threat and Risk Assessments | NMCYBER',
    description:
      'Understand the cyber risks to your business activities. Build a risk register and prioritised action plan with clear ownership through NMCYBER.',
    eyebrow: 'THREAT AND RISK ASSESSMENTS',
    title: 'You cannot fund every security improvement at once.',
    intro:
      'Which risks could do the most harm to your business? We help you examine the information, systems, suppliers and everyday work you depend on, then decide where to focus your effort.',
    action: 'Request a risk review',
    sections: [
      {
        title: 'Start with the work your business needs to keep doing',
        body: 'A payroll deadline, a customer database or access to your main email account may be more important to daily operations than a long technical inventory suggests. We work with your team to understand those dependencies.',
        cards: [
          {
            title: 'Identify what matters',
            body: 'Agree the important business activities, information and systems, and the people responsible for them.',
          },
          {
            title: 'Examine what could go wrong',
            body: 'Discuss relevant threats and the consequences for your operations, customers and staff.',
          },
          {
            title: 'Review what is already in place',
            body: 'Look at the controls and working arrangements that currently reduce the exposure, using the evidence available.',
          },
          {
            title: 'Set the next actions',
            body: 'Prioritise improvements with proposed owners and review dates so the assessment can become part of your management routine.',
          },
        ],
        ordered: true,
      },
      {
        title: 'What you receive',
        items: [
          'A record of the agreed scope and business context.',
          'A risk register that explains the risks and their potential consequences.',
          'Prioritised recommendations with supporting reasons.',
          'An improvement plan with proposed responsibilities and review dates.',
        ],
      },
      {
        title: 'A clearer basis for spending decisions',
        body: 'You can explain why one action is more pressing than another, assign responsibility and revisit the decision as your business changes.',
      },
    ],
    faqs: [
      {
        question: 'Is this suitable for a small business?',
        answer:
          'Yes. The scope can focus on the activities and systems most important to your business. You do not need a large risk function to start.',
      },
      {
        question: 'Can our existing IT provider take part?',
        answer:
          'Yes. Agreeing how your staff and IT provider contribute helps the assessment reflect how the business actually works.',
      },
    ],
    closing: {
      title: 'Choose your next security investment with better information',
      body: 'Tell us what your business depends on and what is worrying you.',
      action: 'Request a risk review',
    },
  },
  'education-and-training': {
    seoTitle: 'Cybersecurity Training for Teams and Leaders | NMCYBER',
    description:
      'Practical cybersecurity workshops and training shaped around staff roles. Cover fraud, phishing, AI use, information handling and incident decisions.',
    eyebrow: 'TAILORED EDUCATION AND TRAINING',
    title: 'Would your team know what to do with a convincing request?',
    intro:
      'A supplier changes its bank details. A caller sounds like the director. Give your people time to practise difficult decisions before the pressure is real.',
    action: 'Discuss training for my team',
    sections: [
      {
        title: 'Training built around their work',
        body: 'We design training around the audience and its responsibilities.',
        cards: [
          {
            title: 'Phishing and suspicious requests',
            body: 'Practise checking messages, recognising pressure and reporting a concern through the right route.',
          },
          {
            title: 'Payment fraud and impersonation',
            body: 'Work through a changed invoice or an urgent executive request. Rehearse the checks that should happen before money moves.',
          },
          {
            title: 'Information handling and AI use',
            body: 'Discuss what staff can share, which tools they may use and who checks the result.',
          },
          {
            title: 'Incident decisions',
            body: 'Practise who needs to be contacted, what to record and how the team hands responsibility over.',
          },
          {
            title: 'Technical cybersecurity skills',
            body: 'Develop practical investigation and defensive capability through scoped exercises. CyberSec LaunchPad also provides live lab missions and mentorship for individuals.',
          },
        ],
        formats: ['Workshops', 'Webinars', 'Practical exercises', 'Executive briefings'],
      },
      {
        title: 'What the engagement can include',
        items: [
          'A discovery discussion about roles, existing procedures and learning needs.',
          'Relevant scenarios, demonstrations and opportunities to ask questions.',
          'Knowledge checks or practical exercises matched to the audience.',
          'Take-home materials and a summary of learning gaps and follow-up actions, as agreed.',
        ],
      },
      {
        title: 'Help managers carry the learning back into work',
        body: 'We agree what participants should be able to do afterwards and how managers can reinforce it. Follow-up may involve a tested verification step, a clearer reporting route or a procedure change.',
      },
    ],
    faqs: [
      {
        question: 'Can you deliver online?',
        answer:
          'Online and facilitated delivery can be discussed when we scope the booking. Tell us the audience size, location and preferred format.',
      },
      {
        question: 'Can you use our own procedures?',
        answer:
          'Yes. Working from your procedures can make an exercise more relevant. We agree which materials can be used and how they will be shared.',
      },
      {
        question: 'Do you train leaders as well as staff?',
        answer:
          'Yes. Executive briefings focus on the decisions, responsibilities and evidence leaders need to understand.',
      },
    ],
    related: {
      label: 'Explore CyberSec LaunchPad for individuals',
      href: 'https://cyberseclaunchpad.com/',
    },
    closing: {
      title: 'Tell us what your team needs to handle better',
      body: 'Include the audience, approximate numbers, topic and preferred timing. We will discuss a tailored proposal.',
      action: 'Discuss team training',
    },
  },
  'independent-research': {
    seoTitle: 'Independent Cybersecurity Research Services | NMCYBER',
    description:
      'Investigate a cybersecurity question or technology choice with structured research. Receive documented methods, evidence, findings and limitations.',
    eyebrow: 'INDEPENDENT RESEARCH SERVICES',
    title: 'Before you back the claim, check the evidence.',
    intro:
      'You may be comparing security tools, investigating an emerging issue or assessing a proposed approach. We help turn the question into a structured investigation you can examine.',
    action: 'Discuss a research question',
    sections: [
      {
        title: 'Questions worth investigating',
        items: [
          'Does this technology meet the needs and constraints of our environment?',
          'What evidence supports the proposed security approach?',
          'How do alternative detection or investigation methods compare?',
          'What can research tell us about the behaviour we want to change?',
        ],
      },
      {
        title: 'How the work is shaped',
        body: 'We agree the question, the evidence needed and the criteria for evaluating it. The work may involve a literature review, analysis of supplied material or technical evaluation in an agreed environment. Our research interests and expertise include cybersecurity practice, human behaviour, digital forensics and detection approaches. We confirm the method, access and limits before the engagement begins.',
      },
      {
        title: 'What you receive',
        items: [
          'The research question and the method used to investigate it.',
          'A documented review or evaluation with supporting evidence.',
          'Findings that distinguish what was observed from what was inferred.',
          'Limitations, unresolved questions and implications for your decision.',
        ],
      },
      {
        title: 'A decision other people can review',
        body: 'Your team can see how the conclusions were reached, challenge the assumptions and identify where further investigation would be useful. That is particularly valuable when a supplier claim is carrying weight in a purchasing decision.',
      },
    ],
    faqs: [
      {
        question: 'Can you evaluate a specific product?',
        answer:
          'We can discuss a scoped evaluation against your requirements. Access to the product, test environment, relevant permissions and evaluation criteria need to be agreed.',
      },
      {
        question: 'Can we use the findings publicly?',
        answer:
          'Agree intended publication and use of the findings at the start. The engagement needs to address attribution, confidential information and any limits on reuse.',
      },
    ],
    closing: {
      title: 'What decision needs better evidence?',
      body: 'Send the question, why it matters and when the answer is needed.',
      action: 'Discuss a research question',
    },
  },
  'candidate-screening-onboarding': {
    seoTitle: 'Cybersecurity Candidate Screening and Onboarding | NMCYBER',
    description:
      'Assess cybersecurity capability through structured interviews and exercises. Build onboarding plans around the role and the new hire’s development needs.',
    eyebrow: 'CANDIDATE SCREENING AND ONBOARDING',
    title: 'The CV tells you what they have studied. What can they do with it?',
    intro:
      'Hiring for cybersecurity means judging practical ability, communication and decisions under uncertainty. We help you assess candidates against the work they would actually be responsible for.',
    action: 'Discuss hiring support',
    sections: [
      {
        title: 'Assess the work behind the application',
        body: 'We help clarify the role requirements and develop relevant assessment tasks. Structured interviews and practical exercises can show how a candidate investigates a problem, explains the evidence and recognises when to ask for help.',
      },
      {
        title: 'What you receive from candidate screening',
        items: [
          'Assessment criteria tied to the agreed role.',
          'Relevant interview questions or practical exercises.',
          'A record of demonstrated strengths and development needs.',
          'Supporting evidence to inform your selection decision.',
        ],
      },
      {
        title: 'Give the successful hire a useful start',
        body: 'Once the role is filled, we can develop an onboarding plan covering required knowledge, supervised practice, workplace procedures and progress checkpoints. The plan helps managers decide where support is needed and what progress should look like.',
      },
      {
        title: 'For employers and recruitment teams',
        body: 'Use this support when a general interview is not enough to judge technical capability, or when a new employee needs a clearer development pathway. We agree how the assessment fits your hiring process and who makes the final decision.',
      },
    ],
    faqs: [
      {
        question: 'Do you make the hiring decision?',
        answer:
          'The employer makes the selection decision. Our role is to provide structured evidence of capability within the agreed assessment scope.',
      },
      {
        question: 'Is this a background checking service?',
        answer:
          'This service focuses on role requirements, practical capability and onboarding. Any separate background or credential checks need their own agreed arrangements.',
      },
      {
        question: 'What should we send first?',
        answer:
          'Start with the role, the number of candidates, your timeline and the capability you need to assess. Arrange candidate information and assessment materials through the agreed process.',
      },
    ],
    closing: {
      title: 'Make the next hire easier to assess and support',
      body: 'Tell us about the role and the parts of the assessment or onboarding process you want help with.',
      action: 'Discuss hiring and onboarding',
    },
  },
};
