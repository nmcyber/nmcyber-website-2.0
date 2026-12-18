import type { Enquiry } from '@/utils/contact-enquiry';

const TITLE = 'New website enquiry';
const REPLY_HINT = 'Use Reply to respond directly to the visitor.';
const FIELD_LABEL_STYLE =
  'margin:0 0 4px;color:#334155;font-size:13px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;';
const SECTION_TITLE_STYLE =
  'margin:0 0 12px;color:#0f172a;font-size:19px;font-weight:800;line-height:1.3;';
const LINK_STYLE = 'color:#075985;text-decoration:underline;';

export function getContactEnquiryEmail(enquiry: ReadonlyMap<keyof Enquiry, string>) {
  const service = enquiry.get('service') ?? '';
  const message = enquiry.get('message') ?? '';
  const timing = enquiry.get('timing');

  const contactDetails = [
    { label: 'Name', value: enquiry.get('name') },
    { label: 'Organisation', value: enquiry.get('organisation') },
    { label: 'Email address', value: enquiry.get('email'), render: renderEmailLink },
    { label: 'Phone number', value: enquiry.get('phone'), render: renderPhoneLink },
  ];

  const text = [
    TITLE,
    `Service: ${service}`,
    `Message:\n${message}`,
    ...(timing ? [`Preferred timing: ${timing}`] : []),
    [
      'Contact details',
      ...contactDetails.flatMap(({ label, value }) => (value ? [`${label}: ${value}`] : [])),
    ].join('\n'),
    REPLY_HINT,
  ].join('\n\n');

  const contactHtml = contactDetails
    .map(({ label, value, render = escapeHtml }) =>
      value
        ? `<div style="margin:0 0 12px;"><p style="${FIELD_LABEL_STYLE}">${label}</p><p style="margin:0;font-size:16px;color:#0f172a;">${render(value)}</p></div>`
        : ''
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${TITLE}</title>
</head>
<body style="margin:0;background-color:#f1f5f9;color:#0f172a;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center" style="padding:16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;table-layout:fixed;background-color:#ffffff;border:1px solid #cbd5e1;">
          <tr>
            <td style="padding:24px;background-color:#0b1224;color:#ffffff;border-top:4px solid #22d3ee;">
              <p style="margin:0 0 8px;font-size:14px;font-weight:bold;letter-spacing:1px;">NM<span style="color:#67e8f9;">CYBER</span></p>
              <h1 style="margin:0;font-size:28px;font-weight:800;line-height:1.2;">${TITLE}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;overflow-wrap:anywhere;word-break:break-word;">
              <h2 style="${FIELD_LABEL_STYLE}">Service</h2>
              <p style="margin:0 0 20px;font-size:22px;font-weight:800;line-height:1.3;">${escapeHtml(service)}</p>
              <h2 style="${SECTION_TITLE_STYLE}">Message</h2>
              <p style="margin:0;padding:12px 16px;border-left:3px solid #0891b2;background-color:#f8fafc;">${escapeHtml(message).replace(/\r\n|\r|\n/g, '<br>')}</p>
              ${timing ? `<div style="margin:16px 0 0;"><p style="${FIELD_LABEL_STYLE}">Preferred timing</p><p style="margin:0;">${escapeHtml(timing)}</p></div>` : ''}
            </td>
          </tr>
          <tr>
            <td style="padding:24px;border-top:1px solid #cbd5e1;overflow-wrap:anywhere;word-break:break-word;">
              <h2 style="${SECTION_TITLE_STYLE}">Contact details</h2>
              ${contactHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:16px 24px;background-color:#f8fafc;border-top:1px solid #cbd5e1;color:#334155;font-size:14px;">
              ${REPLY_HINT}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject: `Website enquiry: ${service}`, text, html };
}

function renderEmailLink(email: string) {
  const address = new URLSearchParams({ email }).toString().slice('email='.length);
  return `<a href="mailto:${address.replace('%40', '@')}" style="${LINK_STYLE}">${escapeHtml(email)}</a>`;
}

function renderPhoneLink(phone: string) {
  const number = phone.replace(/[\s().-]/g, '');
  const text = escapeHtml(phone);
  return /^\+?[0-9]+$/.test(number)
    ? `<a href="tel:${number}" style="${LINK_STYLE}">${text}</a>`
    : text;
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
