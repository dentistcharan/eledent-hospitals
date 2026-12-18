// Google Apps Script web app that appends leads to the "Eledent Website
// Leads Deta" spreadsheet (see google-apps-script/leads-webhook.gs).
// Hardcoded (instead of an env var) so the server's deploy doesn't need any
// extra environment configuration beyond a plain git pull + rebuild.
const SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbw2e3G5aRE01K4e0MBiSjXrAKo7YNJA_N3etXmxv5QI1_-LY3Yv9KxklJuUwUPOi-XRnA/exec";

export type LeadSheetInput = {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  pageName: string;
  pageUrl: string;
  preferredDate?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  submissionId: string;
};

/**
 * Appends a lead as a new row in the dedicated "Eledent Website Leads Deta"
 * spreadsheet via the Google Apps Script web app (see
 * google-apps-script/leads-webhook.gs). Returns false (without throwing)
 * when the append fails, so callers can decide how to treat that as a
 * secondary/backup write.
 */
export async function appendLeadToSheet(input: LeadSheetInput): Promise<boolean> {
  const webhookUrl = SHEETS_WEBHOOK_URL;

  const payload = {
    name: input.name,
    phone: input.phone,
    email: input.email || "",
    timestamp: new Date().toISOString(),
    pageUrl: input.pageUrl,
    pageName: input.pageName,
    message: input.message || "",
    preferredDate: input.preferredDate || "",
    utmSource: input.utm_source || "",
    utmMedium: input.utm_medium || "",
    utmCampaign: input.utm_campaign || "",
    utmTerm: input.utm_term || "",
    utmContent: input.utm_content || "",
    gclid: input.gclid || "",
    fbclid: input.fbclid || "",
    submissionId: input.submissionId,
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });

    const data = await res.json().catch(() => null);

    if (!res.ok || data?.status !== true) {
      console.error("Failed to write lead to Google Sheet:", data);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error writing lead to Google Sheet:", error);
    return false;
  }
}
