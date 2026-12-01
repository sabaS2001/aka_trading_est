const fs = require('fs');
const path = require('path');

const PRIMARY = '#153A69';
const ACCENT = '#D98E34';

// The logo is embedded as an inline attachment (cid:) rather than linked to
// the live site. Hotlinking broke in practice — the production URL 404'd —
// and even a working URL would be one deploy away from breaking again. A
// local copy read once at startup has no such dependency.
const LOGO_CID = 'akalogo';
const logoAttachment = {
  filename: 'aka-logo.png',
  content: fs.readFileSync(path.join(__dirname, '../assets/logo.png')),
  contentId: LOGO_CID,
};

// Escapes user-submitted values before they're interpolated into the HTML
// email, since this content comes straight from public contact/career forms.
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Renders one label/value row inside the details table.
function row(label, value) {
  if (!value) return '';
  return `
    <tr>
      <td style="padding: 12px 0; border-bottom: 1px solid #E8EBEF; font-family: Georgia, 'Times New Roman', serif; font-size: 13px; color: #6B7686; width: 140px; vertical-align: top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding: 12px 0; border-bottom: 1px solid #E8EBEF; font-family: Georgia, 'Times New Roman', serif; font-size: 15px; color: #1C232E; vertical-align: top;">
        ${escapeHtml(value)}
      </td>
    </tr>`;
}

// Shared branded wrapper every notification email is rendered inside.
// Header uses the logo's own light background rather than the navy brand
// color — the logo itself is navy-on-transparent, and CSS filters (the
// previous approach for inverting it to white) aren't reliably supported
// across email clients, so a navy-on-navy header made the logo invisible.
function layout({ eyebrow, title, rowsHtml, note }) {
  return `
  <!doctype html>
  <html lang="en">
    <head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /></head>
    <body style="margin:0; padding:0; background-color:#F3F5F8;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F3F5F8; padding: 32px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 560px; background-color:#ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(21,24,29,0.08);">

              <!-- Header -->
              <tr>
                <td style="background-color:#ffffff; padding: 28px 32px; border-bottom: 3px solid ${PRIMARY};">
                  <img src="cid:${LOGO_CID}" alt="AKA Trading Est" height="64" style="display:block;" />
                </td>
              </tr>

              <!-- Title -->
              <tr>
                <td style="padding: 32px 32px 0 32px;">
                  <p style="margin:0 0 6px 0; font-family: Georgia, 'Times New Roman', serif; font-size: 12px; font-weight: bold; letter-spacing: 0.08em; text-transform: uppercase; color: ${ACCENT};">
                    ${escapeHtml(eyebrow)}
                  </p>
                  <h1 style="margin:0; font-family: Georgia, 'Times New Roman', serif; font-size: 22px; color: ${PRIMARY};">
                    ${escapeHtml(title)}
                  </h1>
                </td>
              </tr>

              <!-- Details table -->
              <tr>
                <td style="padding: 20px 32px 8px 32px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    ${rowsHtml}
                  </table>
                </td>
              </tr>

              ${note ? `
              <tr>
                <td style="padding: 8px 32px 28px 32px;">
                  <p style="margin:0; font-family: Georgia, 'Times New Roman', serif; font-size: 14px; color: #6B7686;">
                    ${note}
                  </p>
                </td>
              </tr>` : `<tr><td style="padding-bottom: 12px;"></td></tr>`}

              <!-- Footer -->
              <tr>
                <td style="padding: 18px 32px; background-color:#F3F5F8; border-top: 1px solid #E8EBEF;">
                  <p style="margin:0; font-family: Georgia, 'Times New Roman', serif; font-size: 12px; color: #AEB6C2;">
                    This email was sent automatically from the AKA Trading Est. website.
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
}

function careerApplicationEmail({ firstName, lastName, email, phoneNumber, position, hasCv }) {
  const rowsHtml = [
    row('Name', `${firstName} ${lastName}`),
    row('Position', position),
    row('Email', email),
    row('Phone', phoneNumber),
    row('CV Attached', hasCv ? 'Yes — see attachment' : 'No file was uploaded'),
  ].join('');

  const html = layout({
    eyebrow: 'Careers',
    title: 'New Career Application',
    rowsHtml,
    note: 'Reply to this email to respond directly to the applicant.',
  });

  const text = [
    'New Career Application',
    `Name: ${firstName} ${lastName}`,
    `Position: ${position}`,
    `Email: ${email}`,
    `Phone: ${phoneNumber}`,
    `CV Attached: ${hasCv ? 'Yes' : 'No'}`,
  ].join('\n');

  return { html, text };
}

function contactMessageEmail({ fullName, email, phoneNumber, companyName, inquiry }) {
  const rowsHtml = [
    row('Name', fullName),
    row('Company', companyName),
    row('Email', email),
    row('Phone', phoneNumber),
    row('Inquiry', inquiry),
  ].join('');

  const html = layout({
    eyebrow: 'Contact Us',
    title: 'New Contact Message',
    rowsHtml,
    note: 'Reply to this email to respond directly to the sender.',
  });

  const text = [
    'New Contact Message',
    `Name: ${fullName}`,
    `Company: ${companyName}`,
    `Email: ${email}`,
    `Phone: ${phoneNumber}`,
    `Inquiry: ${inquiry}`,
  ].join('\n');

  return { html, text };
}

module.exports = { careerApplicationEmail, contactMessageEmail, logoAttachment };
