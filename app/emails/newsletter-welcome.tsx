/**
 * Builds the NMCYBER newsletter welcome email payload (`subject`, `text`, `html`, `headers`).
 *
 * @param unsubscribeHref - Signed HTTP(S) unsubscribe URL; falls back to a `mailto:` link.
 *   When an HTTP(S) URL is provided, includes the `List-Unsubscribe-Post` header
 *   for RFC 8058 one-click unsubscribe support in Gmail/Yahoo.
 */

const DEFAULT_UNSUBSCRIBE_HREF =
  'mailto:info@nmcyber.com.au?subject=Unsubscribe%20from%20NMCYBER%20Newsletter';

export function getNewsletterWelcomeEmail(unsubscribeHref = DEFAULT_UNSUBSCRIBE_HREF) {
  const year = new Date().getFullYear();

  const subject = 'Welcome to the NMCYBER Newsletter';

  const headers: Record<string, string> = {
    'List-Unsubscribe': `<${unsubscribeHref}>`,
    ...(unsubscribeHref.startsWith('http')
      ? { 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
      : {}),
  };

  const text = [
    'You are subscribed to NMCYBER updates.',
    '',
    'Thanks for joining our newsletter. We will send practical cybersecurity insights, threat briefings, and updates on our upcoming training programmes straight to your inbox.',
    '',
    'Explore CyberSec Launchpad: https://cyberseclaunchpad.com/programmes',
    '',
    'Questions? Reach us at info@nmcyber.com.au',
    `To unsubscribe, reply with "Unsubscribe" or use: ${unsubscribeHref}`,
  ].join('\n');

  const html = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Welcome to NMCYBER</title>
  </head>
  <body style="margin:0;padding:0;background-color:#020617;font-family:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#e2e8f0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#020617;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#0b1224;border:1px solid rgba(34,211,238,0.25);border-radius:16px;overflow:hidden;">
            <!-- Top Cyan Accent Bar -->
            <tr>
              <td style="height:3px;background:linear-gradient(90deg,transparent,#22d3ee,transparent);font-size:0;line-height:0;"> </td>
            </tr>

            <!-- Header / Brand -->
            <tr>
              <td style="padding:32px 32px 20px 32px;">
                <span style="font-size:24px;font-weight:800;letter-spacing:-0.02em;color:#ffffff;">
                  NM<span style="color:#22d3ee;">CYBER</span>
                </span>
              </td>
            </tr>

            <!-- Main Content -->
            <tr>
              <td style="padding:0 32px 28px 32px;">
                <h1 style="margin:0 0 14px 0;font-size:20px;font-weight:700;line-height:1.35;color:#ecfeff;">
                  You’re subscribed to NMCYBER updates.
                </h1>
                <p style="margin:0 0 16px 0;font-size:14px;line-height:1.65;color:#cbd5e1;">
                  Thanks for joining our newsletter. We’ll send practical cybersecurity insights, threat briefings, and updates on our upcoming training programmes straight to your inbox.
                </p>
                <p style="margin:0 0 24px 0;font-size:14px;line-height:1.65;color:#cbd5e1;">
                  In the meantime, you can explore our hands-on training tracks over at CyberSec Launchpad.
                </p>

                <!-- CTA Button -->
                <table role="presentation" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="border-radius:10px;background-color:#0891b2;">
                      <a
                        href="https://cyberseclaunchpad.com/programmes"
                        target="_blank"
                        rel="noopener noreferrer"
                        style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:10px;"
                      >
                        Explore CyberSec Launchpad →
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Divider -->
            <tr>
              <td style="padding:0 32px;">
                <div style="height:1px;background-color:rgba(34,211,238,0.18);"></div>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:20px 32px 28px 32px;font-size:12px;line-height:1.6;color:#64748b;">
                <p style="margin:0 0 6px 0;">
                  © ${year} NMCYBER (nmcyber.com.au). All Rights Reserved.
                </p>
                <p style="margin:0 0 10px 0;">
                  Questions? Reach us at
                  <a href="mailto:info@nmcyber.com.au" style="color:#22d3ee;text-decoration:none;">info@nmcyber.com.au</a>
                </p>
                <p style="margin:0;color:#94a3b8;">
                  No longer want to receive these emails?
                  <a href="${unsubscribeHref}" style="color:#22d3ee;text-decoration:underline;">Unsubscribe</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();

  return { subject, text, html, headers };
}
