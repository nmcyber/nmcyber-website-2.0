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
  <body style="margin:0;padding:0;background-color:#020617;font-family:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#e2e8f0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#020617;">
      <tr>
        <td align="center" style="padding:40px 16px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#0b1224;border:1px solid #234653;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="height:3px;background-color:#22d3ee;background-image:linear-gradient(90deg,#0b1224,#22d3ee,#0b1224);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:32px 32px 20px;">
                <span style="font-size:24px;font-weight:800;letter-spacing:-0.02em;color:#ffffff;">NM<span style="color:#22d3ee;">CYBER</span></span>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 28px;font-size:14px;line-height:1.65;color:#cbd5e1;">
                <h1 style="margin:0 0 12px;font-size:20px;font-weight:700;line-height:1.35;color:#ecfeff;">${escapeHtml(title)}</h1>
                <p style="margin:0 0 20px;">Your requested PDF is attached.</p>
                <p style="margin:0 0 16px;">${escapeHtml(content.hook)}</p>
                <p style="margin:0 0 24px;">${escapeHtml(content.invitation)}</p>
                <table role="presentation" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="border-radius:10px;background-color:#0e7490;">
                      <a href="${escapeHtml(contactUrl.href)}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:600;line-height:20px;color:#ffffff;text-decoration:none;border-radius:10px;">${escapeHtml(content.cta)} &rarr;</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px;">
                <div style="height:1px;background-color:#234653;"></div>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 28px;font-size:12px;line-height:1.6;color:#94a3b8;">
                <p style="margin:0;">© ${new Date().getFullYear()} NMCYBER (nmcyber.com.au). All Rights Reserved.</p>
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
