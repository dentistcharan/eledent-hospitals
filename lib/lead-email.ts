import nodemailer, { type Transporter } from "nodemailer";

// Clinic inboxes that should get a copy of every lead notification,
// regardless of which location the lead selected on the form.
const NOTIFY_RECIPIENTS = [
  "Eledentbanjarahills@eledenthospitals.com",
  "eledenthospitals@gmail.com",
  "Eledentkukatpally@gmail.com",
  "Manikonda@eledenthospitals.com",
  "Eledentkompally@eledenthospitals.com",
];

export type LeadEmailInput = {
  name: string;
  phone: string;
  email?: string;
  pageName: string;
  pageUrl: string;
  locationId?: string;
};

let transporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });
  }
  return transporter;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
    };
    return entities[character];
  });
}

function buildLeadEmailHtml(input: LeadEmailInput): string {
  const name = escapeHtml(input.name);
  const phone = escapeHtml(input.phone);
  const email = input.email ? escapeHtml(input.email) : "Not provided";
  const location = input.locationId ? escapeHtml(input.locationId) : "Not selected";
  const pageName = escapeHtml(input.pageName);
  const safePageUrl = /^https?:\/\//i.test(input.pageUrl)
    ? escapeHtml(input.pageUrl)
    : "https://eledenthospitals.com";
  const phoneHref = input.phone.replace(/\D/g, "");

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#f6f2ea;font-family:Arial,Helvetica,sans-serif;color:#24313d;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f6f2ea;">
      <tr>
        <td align="center" style="padding:28px 12px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background:#ffffff;border:1px solid #eadfce;border-radius:18px;overflow:hidden;">
            <tr>
              <td style="background:#193c46;padding:30px 34px;border-top:5px solid #f37021;">
                <div style="font-size:25px;line-height:1.2;font-weight:700;color:#ffffff;letter-spacing:-0.4px;">Eledent <span style="color:#f37021;">Dental Hospitals</span></div>
                <div style="margin-top:7px;font-size:10px;line-height:1.4;font-weight:700;color:#dce8e9;letter-spacing:2px;text-transform:uppercase;">Advanced dental care across Hyderabad</div>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 34px 12px;">
                <div style="font-size:10px;font-weight:700;color:#f37021;letter-spacing:2px;text-transform:uppercase;">New appointment enquiry</div>
                <h1 style="margin:9px 0 8px;font-size:28px;line-height:1.25;color:#193c46;">New lead from ${pageName}</h1>
                <p style="margin:0;color:#68737d;font-size:14px;line-height:1.6;">A patient has submitted an appointment request. Please contact them promptly.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 34px 8px;">
                <div style="padding:13px 16px;background:#fff4ec;border:1px solid #ffd4b8;border-radius:9px;color:#c6530b;font-size:11px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;">● Follow-up pending</div>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 34px 8px;">
                <h2 style="margin:0 0 12px;font-size:18px;color:#193c46;">Patient details</h2>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;font-size:13px;">
                  <tr><td style="width:34%;padding:13px 0;color:#7b858d;border-bottom:1px solid #eee5d8;">Name</td><td style="padding:13px 0;font-weight:700;color:#24313d;border-bottom:1px solid #eee5d8;">${name}</td></tr>
                  <tr><td style="padding:13px 0;color:#7b858d;border-bottom:1px solid #eee5d8;">Phone</td><td style="padding:13px 0;font-weight:700;border-bottom:1px solid #eee5d8;"><a href="tel:${phoneHref}" style="color:#e65f12;text-decoration:none;">${phone}</a></td></tr>
                  <tr><td style="padding:13px 0;color:#7b858d;border-bottom:1px solid #eee5d8;">Email</td><td style="padding:13px 0;font-weight:700;color:#24313d;border-bottom:1px solid #eee5d8;">${email}</td></tr>
                  <tr><td style="padding:13px 0;color:#7b858d;border-bottom:1px solid #eee5d8;">Location</td><td style="padding:13px 0;font-weight:700;color:#24313d;border-bottom:1px solid #eee5d8;">${location}</td></tr>
                  <tr><td style="padding:13px 0;color:#7b858d;border-bottom:1px solid #eee5d8;">Form source</td><td style="padding:13px 0;font-weight:700;color:#24313d;border-bottom:1px solid #eee5d8;">${pageName}</td></tr>
                </table>
              </td>
            </tr>
            <tr>
              <td align="center" style="padding:24px 34px 34px;">
                <a href="tel:${phoneHref}" style="display:inline-block;background:#f37021;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:14px 24px;border-radius:24px;margin:0 4px 8px;">Call patient</a>
                <a href="${safePageUrl}" style="display:inline-block;background:#193c46;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:14px 24px;border-radius:24px;margin:0 4px 8px;">View source page</a>
              </td>
            </tr>
            <tr>
              <td align="center" style="background:#fbf8f3;border-top:1px solid #eee5d8;padding:18px 24px;color:#899198;font-size:10px;line-height:1.6;">
                <strong style="color:#193c46;">Eledent Dental Hospitals</strong> · Hyderabad<br>
                Automated website lead notification for internal follow-up.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function sendLeadEmail(input: LeadEmailInput): Promise<boolean> {
  const t = getTransporter();
  if (!t) {
    console.error("SMTP_USER/SMTP_PASS not configured; skipping lead email.");
    return false;
  }

  const subject = `New Lead: ${input.name} - ${input.pageName}`;
  const text = [
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    input.email ? `Email: ${input.email}` : null,
    input.locationId ? `Location: ${input.locationId}` : null,
    `Page: ${input.pageName}`,
    `URL: ${input.pageUrl}`,
  ]
    .filter(Boolean)
    .join("\n");
  const html = buildLeadEmailHtml(input);

  try {
    await t.sendMail({
      from: process.env.SMTP_USER,
      to: NOTIFY_RECIPIENTS,
      subject,
      text,
      html,
    });
    return true;
  } catch (error) {
    console.error("Failed to send lead notification email:", error);
    return false;
  }
}
