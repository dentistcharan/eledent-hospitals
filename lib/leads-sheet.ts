// Google Apps Script web app that appends leads to the "Eledent Website
// Leads Deta" spreadsheet (see google-apps-script/leads-webhook.gs).
// Hardcoded (instead of an env var) so the server's deploy doesn't need any
// extra environment configuration beyond a plain git pull + rebuild.
const SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbzsUkmdVA4I3zpL33K2WdzRvn6r3SqaPO83unjpnlvM6QOJFjg48WynoWXLjySkVdn25w/exec";

export type LeadSheetInput = {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  pageName: string;
  pageUrl: string;
  preferredDate?: string;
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
