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
  message?: string;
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
    input.message ? `Message: ${input.message}` : null,
    `Page: ${input.pageName}`,
    `URL: ${input.pageUrl}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await t.sendMail({
      from: process.env.SMTP_USER,
      to: NOTIFY_RECIPIENTS,
      subject,
      text,
    });
    return true;
  } catch (error) {
    console.error("Failed to send lead notification email:", error);
    return false;
  }
}
