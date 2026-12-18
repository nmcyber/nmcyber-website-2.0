import { COMPANY_INFO, CONTACT_CTA_LINK, SERVICE_DIRECTORY } from '@/utils/constants';

const guideEmailContent = {
  'small-business-checklist': {
    hook: 'If you lost access to your main business account tomorrow, would you know how to recover it? Use the checklist to identify what to address first.',
    invitation:
      'Tell us what you found. We can discuss whether a risk review or a practical staff training session would help.',
    cta: 'Discuss your next step',
  },
  'ai-cyber-executive-briefing': {
    hook: 'Which AI tools does your team already use, and who decides what information can go into them? Take that question to your next leadership discussion.',
    invitation:
      'Talk with us about your team’s AI use and the oversight questions you need to resolve.',
    cta: 'Discuss AI readiness',
  },
  'safer-ai-workbook': {
    hook: 'Pick one task where you used AI. Record what you checked and what you contributed so you have a concrete example to share in an interview.',
    invitation:
      'Bring a piece of work and we can discuss how to explain your contribution and the checks you made.',
    cta: 'Discuss career support',
  },
  'readyscore-guide': {
    hook: 'Your team may recognise phishing. Do they know where to report it and what happens next? Use the guide to start that discussion.',
    invitation: 'Talk with us about your team’s phishing exposure, reporting and response.',
    cta: 'Discuss a READYScore review',
    service: 'threat-and-risk-assessment',
  },
} satisfies Record<string, { hook: string; invitation: string; cta: string; service?: string }>;

export function getResourceGuideEmail(guideId: keyof typeof guideEmailContent, title: string) {
  const content = guideEmailContent[guideId];
  const contactUrl = new URL(CONTACT_CTA_LINK.href, COMPANY_INFO.website);
  if ('service' in content && SERVICE_DIRECTORY.services.some(({ id }) => id === content.service)) {
    contactUrl.searchParams.set('service', content.service);
  }

  const subject = `Your ${title}`;
  const opening = `Your requested guide, ${title}, is attached as a PDF.`;
  const text = [
    opening,
    content.hook,
    content.invitation,
    `${content.cta}: ${contactUrl.href}`,
    'NMCYBER',
  ].join('\n\n');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;background:#020617;color:#e2e8f0;font-family:Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#0b1224;border-top:3px solid #22d3ee;border-radius:12px;">
          <tr>
            <td style="padding:24px;font-size:16px;line-height:1.6;">
              <p style="margin:0 0 16px;font-size:20px;font-weight:bold;color:#fff;">NM<span style="color:#22d3ee;">CYBER</span></p>
              <h1 style="margin:0 0 12px;font-size:24px;line-height:1.3;color:#fff;">${escapeHtml(title)}</h1>
              <p style="margin:0 0 16px;">${escapeHtml(opening)}</p>
              <p style="margin:0 0 16px;">${escapeHtml(content.hook)}</p>
              <p style="margin:0 0 20px;">${escapeHtml(content.invitation)}</p>
              <a href="${escapeHtml(contactUrl.href)}" style="display:inline-block;padding:12px 18px;border-radius:8px;background:#22d3ee;color:#082f49;font-weight:bold;text-decoration:underline;">${escapeHtml(content.cta)}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
