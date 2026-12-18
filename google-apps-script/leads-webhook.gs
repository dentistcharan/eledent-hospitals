/**
 * Google Apps Script Web App that receives lead/appointment submissions from
 * the eledenthospitals.com website and appends them as new rows to this
 * spreadsheet's first sheet (the "Eledent Website Leads Deta" sheet).
 *
 * This spreadsheet is dedicated to website leads only — it does not touch
 * the older "Landing Pages Leads" / ad-campaign sheet at all.
 *
 * SETUP
 * 1. Open the "Eledent Website Leads Deta" spreadsheet.
 * 2. Extensions -> Apps Script.
 * 3. Delete anything in Code.gs and paste this whole file in.
 * 4. Deploy -> New deployment -> type "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    Click "Deploy" (not just "Authorize access") and finish any Google
 *    sign-in/permission prompts that pop up.
 * 5. Copy the "Web app URL" (it must end in /exec) and put it into the
 *    website's .env as GOOGLE_SHEETS_WEBHOOK_URL.
 * 6. Whenever you edit this script, use Deploy -> Manage deployments -> edit
 *    (pencil) -> New version, otherwise the live URL keeps running old code.
 */

const HEADERS = [
  "Serial No",
  "Timestamp",
  "Name",
  "Email",
  "Phone",
  "Preferred Date",
  "Message",
  "Page URL",
  "Page Name",
];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    ensureHeaders(sheet);

    const serialNo = sheet.getLastRow(); // header is row 1, so this is the next row's serial number
    const row = [
      serialNo,
      body.timestamp || new Date().toISOString(),
      body.name || "",
      body.email || "",
      body.phone || "",
      body.preferredDate || "",
      body.message || "",
      body.pageUrl || "",
      body.pageName || "",
    ];

    sheet.appendRow(row);

    return jsonResponse({ status: true, message: "Lead Added" });
  } catch (error) {
    return jsonResponse({ status: false, error: error.toString() });
  }
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
