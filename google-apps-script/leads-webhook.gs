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
  "UTM Source",
  "UTM Medium",
  "UTM Campaign",
  "UTM Term",
  "UTM Content",
  "GCLID",
  "FBCLID",
  "Submission ID",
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
      body.utmSource || "",
      body.utmMedium || "",
      body.utmCampaign || "",
      body.utmTerm || "",
      body.utmContent || "",
      body.gclid || "",
      body.fbclid || "",
      body.submissionId || "",
    ];

    sheet.appendRow(row);
    const appendedRow = sheet.getLastRow();
    sheet
      .getRange(appendedRow, 1, 1, HEADERS.length)
      .setVerticalAlignment("middle")
      .setHorizontalAlignment("left")
      .setFontSize(10)
      .setBorder(true, true, true, true, true, true, "#E5E7EB", SpreadsheetApp.BorderStyle.SOLID)
      .setWrap(true);
    sheet.setRowHeight(appendedRow, 36);

    return jsonResponse({ status: true, message: "Lead Added" });
  } catch (error) {
    return jsonResponse({ status: false, error: error.toString() });
  }
}

function ensureHeaders(sheet) {
  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange
    .setValues([HEADERS])
    .setBackground("#F37021")
    .setFontColor("#FFFFFF")
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setFontSize(10)
    .setBorder(true, true, true, true, true, true, "#D65F13", SpreadsheetApp.BorderStyle.SOLID)
    .setWrap(true);

  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 44);

  const widths = [80, 170, 160, 200, 130, 130, 260, 280, 170, 140, 140, 170, 150, 170, 220, 220, 220];
  widths.forEach(function (width, index) {
    sheet.setColumnWidth(index + 1, width);
  });
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
