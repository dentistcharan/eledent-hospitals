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
  pageName: string;
  pageUrl: string;
  preferredDate?: string;
};

/**
 * Appends a lead to the existing "Landing Pages Leads" tab via the Google
 * Apps Script web app (see google-apps-script/leads-webhook.gs), below
 * whatever rows your ad/Zapier automations already put there — this never
 * touches those rows, it only appends. Every row gets utm_source = "Website"
 * so these leads are identifiable among the ad-sourced ones. Returns false
 * (without throwing) when the sheet webhook isn't configured or the append
 * fails, so callers can decide how to treat that as a secondary/backup write.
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
    firstName,
    lastName,
    phone: input.phone,
    email: input.email || "",
    timestamp: now.toISOString(),
    entryDate: formatEntryDate(now),
    pageUrl: input.pageUrl,
    leadId,
    conversionActionName: "Website Form Submission",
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
