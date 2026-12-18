/**
 * Google Apps Script Web App that receives lead/appointment submissions from
 * the eledenthospitals.com website and appends them to the EXISTING
 * "Landing Pages Leads" tab, directly below whatever rows are already there
 * (including the ones your ad/Zapier automations keep adding — this script
 * only appends, it never touches or resets existing rows, so that flow
 * keeps running exactly as before).
 *
 * Every row this script adds gets utm_source = "Website" (column G), so you
 * can tell at a glance, mixed in with the ad leads, which rows came from the
 * website's own forms rather than a paid campaign.
 *
 * SETUP
 * 1. Open the "Eledent Hospital Leads" spreadsheet, "Landing Pages Leads" tab.
 * 2. Extensions -> Apps Script.
 * 3. Delete anything in Code.gs and paste this whole file in.
 * 4. Deploy -> New deployment -> type "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the "Web app URL" it gives you and put it into the website's .env
 *    as GOOGLE_SHEETS_WEBHOOK_URL.
 * 6. Whenever you edit this script, use Deploy -> Manage deployments -> edit
 *    (pencil) -> New version, otherwise the live URL keeps running old code.
 */

const SHEET_NAME = "Landing Pages Leads";
const PAGE_NAME_HEADER = "Page Name";
const MESSAGE_HEADER = "Message";
const PREFERRED_DATE_HEADER = "Preferred Date";

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({ status: false, error: "Sheet not found: " + SHEET_NAME });
    }

    ensureExtraHeaders(sheet);

    const row = [
      body.firstName || "", // A - first name
      body.lastName || "", // B - Last Name
      body.phone || "", // C - Phone
      body.email || "", // D - Email
      "", // E - Entry Date (duplicate column, left blank to match existing data)
      body.timestamp || "", // F - TimeStamp
      "Website", // G - utm_source (marks this row as coming from the website's own forms)
      "", // H - utm_medium
      "", // I - utm_campaign
      "", // J - utm_term
      "", // K - utm_content
      "", // L - Treatment
      "", // M - Location
      body.pageUrl || "", // N - Page Url
      "", // O - utm_gclid
      body.leadId || "", // P - Lead_Id
      body.conversionActionName || "", // Q - Conversion_Action_Name
      body.entryDate || "", // R - Entry Date (actual date, dd/mm/yyyy)
      "", // S - Lead Status
      "", // T - Appointment
      "", // U - Visited
      "", // V - Follow-up 1
      "", // W - Follow-up 2
      "", // X - Follow-up 3
      "", // Y - Net Revenue Generated
      "", // Z - Monthly Spend
      "", // AA - hashed_email_sha256
      "", // AB - hashed_phone_sha256
      body.pageName || "", // AC - Page Name (which page/section the form was on)
      body.message || "", // AD - Message
      body.preferredDate || "", // AE - Preferred Date (from the Contact Us appointment form)
    ];

    sheet.appendRow(row);

    return jsonResponse({ status: true, message: "Lead Added" });
  } catch (error) {
    return jsonResponse({ status: false, error: error.toString() });
  }
}

function ensureExtraHeaders(sheet) {
  // Columns AC (29), AD (30) and AE (31). Add each header once if missing.
  if (!sheet.getRange(1, 29).getValue()) {
    sheet.getRange(1, 29).setValue(PAGE_NAME_HEADER);
  }
  if (!sheet.getRange(1, 30).getValue()) {
    sheet.getRange(1, 30).setValue(MESSAGE_HEADER);
  }
  if (!sheet.getRange(1, 31).getValue()) {
    sheet.getRange(1, 31).setValue(PREFERRED_DATE_HEADER);
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
