function splitName(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  const firstName = parts.shift() || "";
  const lastName = parts.join(" ");
  return { firstName, lastName };
}

function formatEntryDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export type LeadSheetInput = {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  section: string;
  pageUrl: string;
  location?: string;
  preferredDate?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
};

/**
 * Appends a lead to the "Landing Pages Leads" tab via the Google Apps Script
 * web app (see google-apps-script/leads-webhook.gs). Returns false (without
 * throwing) when the sheet webhook isn't configured or the append fails, so
 * callers can decide how to treat that as a secondary/backup write.
 */
export async function appendLeadToSheet(input: LeadSheetInput): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error("GOOGLE_SHEETS_WEBHOOK_URL is not configured.");
    return false;
  }

  const { firstName, lastName } = splitName(input.name);
  const now = new Date();
  const leadId = `WEB-${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`;

  const payload = {
    token: process.env.LEADS_WEBHOOK_SECRET || "",
    firstName,
    lastName,
    phone: input.phone,
    email: input.email || "",
    timestamp: now.toISOString(),
    entryDate: formatEntryDate(now),
    utmSource: input.utmSource || "",
    utmMedium: input.utmMedium || "",
    utmCampaign: input.utmCampaign || "",
    utmTerm: input.utmTerm || "",
    utmContent: input.utmContent || "",
    gclid: input.gclid || "",
    location: input.location || "",
    pageUrl: input.pageUrl,
    leadId,
    conversionActionName: "Website Form Submission",
    section: input.section,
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

    if (!res.ok || !data?.ok) {
      console.error("Failed to write lead to Google Sheet:", data);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error writing lead to Google Sheet:", error);
    return false;
  }
}
