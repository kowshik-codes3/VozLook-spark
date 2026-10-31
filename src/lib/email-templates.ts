/**
 * email-templates.ts
 * Branded HTML email templates for VozLook Studios contact form submissions.
 */

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  site?: string;
  services: string[];
  budget?: string;
  message: string;
}

/** Studio notification email — sent to hello@vozlookstudios.com */
export function buildStudioEmail(data: ContactFormData): string {
  const { name, email, company, site, services, budget, message } = data;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Project Inquiry — VozLook Studios</title>
</head>
<body style="margin:0;padding:0;background:#050505;font-family:'Inter',Arial,sans-serif;color:#ffffff;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050505;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#101010;border-radius:24px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;max-width:600px;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#7b2ff7,#00d9ff);padding:32px 40px;">
              <p style="margin:0;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,255,255,0.8);">
                New Project Inquiry
              </p>
              <h1 style="margin:8px 0 0;font-size:28px;font-weight:600;color:#ffffff;letter-spacing:-0.02em;">
                VozLook Studios
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <p style="margin:0 0 24px;font-size:16px;color:rgba(255,255,255,0.7);line-height:1.6;">
                You have a new inquiry from <strong style="color:#ffffff;">${name}</strong>.
              </p>

              <!-- Details grid -->
              ${row("Name", name)}
              ${row("Email", `<a href="mailto:${email}" style="color:#00d9ff;text-decoration:none;">${email}</a>`)}
              ${company ? row("Company", company) : ""}
              ${site ? row("Website", `<a href="${site.startsWith("http") ? site : "https://" + site}" style="color:#00d9ff;text-decoration:none;">${site}</a>`) : ""}
              ${services.length ? row("Services", services.join(", ")) : ""}
              ${budget ? row("Budget", budget) : ""}

              <!-- Message -->
              <div style="margin-top:28px;background:#171717;border-radius:16px;padding:24px;border:1px solid rgba(255,255,255,0.06);">
                <p style="margin:0 0 10px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,255,255,0.4);">
                  Message
                </p>
                <p style="margin:0;font-size:15px;color:rgba(255,255,255,0.85);line-height:1.7;white-space:pre-wrap;">${escHtml(message)}</p>
              </div>

              <!-- CTA -->
              <div style="margin-top:32px;text-align:center;">
                <a href="mailto:${email}?subject=Re: Your inquiry at VozLook Studios"
                   style="display:inline-block;background:linear-gradient(135deg,#7b2ff7,#00d9ff);color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:100px;font-size:14px;font-weight:600;letter-spacing:0.02em;">
                  Reply to ${name}
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 40px;border-top:1px solid rgba(255,255,255,0.06);">
              <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.3);text-align:center;">
                VozLook Studios · hello@vozlookstudios.com · vozlookstudios.com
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

/** Confirmation email — sent back to the client */
export function buildClientConfirmationEmail(name: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>We received your inquiry — VozLook Studios</title>
</head>
<body style="margin:0;padding:0;background:#050505;font-family:'Inter',Arial,sans-serif;color:#ffffff;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050505;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#101010;border-radius:24px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;max-width:600px;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#1a0e2a,#7b2ff7 60%,#00d9ff);padding:32px 40px;">
              <p style="margin:0;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,255,255,0.8);">
                Inquiry Received
              </p>
              <h1 style="margin:8px 0 0;font-size:28px;font-weight:600;color:#ffffff;letter-spacing:-0.02em;">
                VozLook Studios
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h2 style="margin:0 0 12px;font-size:22px;font-weight:600;color:#ffffff;">
                Thanks, ${escHtml(name)} — we got it. ✦
              </h2>
              <p style="margin:0 0 20px;font-size:15px;color:rgba(255,255,255,0.65);line-height:1.7;">
                A member of our studio will review your inquiry and reach out within
                <strong style="color:#ffffff;">one business day</strong> to set up an
                intro call or share next steps.
              </p>
              <p style="margin:0 0 32px;font-size:15px;color:rgba(255,255,255,0.65);line-height:1.7;">
                In the meantime, feel free to browse our portfolio or follow our work.
              </p>

              <!-- CTA -->
              <div style="text-align:center;">
                <a href="https://vozlookstudios.com/portfolio"
                   style="display:inline-block;background:linear-gradient(135deg,#7b2ff7,#00d9ff);color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:100px;font-size:14px;font-weight:600;letter-spacing:0.02em;">
                  Explore Our Portfolio
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 40px;border-top:1px solid rgba(255,255,255,0.06);">
              <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.3);text-align:center;">
                VozLook Studios · hello@vozlookstudios.com · vozlookstudios.com<br/>
                You received this email because you submitted an inquiry.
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

/* ── Helpers ── */

function row(label: string, value: string): string {
  return `
  <div style="display:flex;align-items:baseline;gap:16px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.05);">
    <span style="min-width:100px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.35);">
      ${label}
    </span>
    <span style="font-size:14px;color:rgba(255,255,255,0.85);">${value}</span>
  </div>`;
}

function escHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
