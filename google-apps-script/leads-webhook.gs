/**
 * Google Apps Script Web App that receives lead submissions from the
 * eledenthospitals.com website and appends them to the "Landing Pages Leads"
 * tab, directly below whatever rows already exist there.
 *
 * SETUP
 * 1. Open the "Eledent Hospital Leads" spreadsheet.
 * 2. Extensions -> Apps Script.
 * 3. Delete anything in Code.gs and paste this whole file in.
 * 4. Project Settings (gear icon) -> Script Properties -> add a property
 *    named LEADS_WEBHOOK_SECRET with any random string value. Put the same
 *    value into the website's .env as LEADS_WEBHOOK_SECRET.
 * 5. Deploy -> New deployment -> type "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Copy the "Web app URL" it gives you and send it to the dev team to put
 *    into the website's .env as GOOGLE_SHEETS_WEBHOOK_URL.
 * 7. Whenever you edit this script, use Deploy -> Manage deployments -> edit
 *    (pencil) -> New version, otherwise the live URL keeps running old code.
 */

const SHEET_NAME = "Landing Pages Leads";
const SHEET_GID = 1307390433;
const SECTION_HEADER = "Form Section";
const MESSAGE_HEADER = "Message";
const PREFERRED_DATE_HEADER = "Preferred Date";

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);

    const expectedSecret = PropertiesService.getScriptProperties().getProperty(
      "LEADS_WEBHOOK_SECRET"
    );
    if (expectedSecret && body.token !== expectedSecret) {
      return jsonResponse({ ok: false, message: "Unauthorized." });
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet =
      spreadsheet.getSheets().find(function (item) {
        return item.getSheetId() === SHEET_GID;
      }) || spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({ ok: false, message: "Sheet not found: " + SHEET_NAME });
    }

    ensureExtraHeaders(sheet);

    const row = [
      body.firstName || "", // A - first name
      body.lastName || "", // B - Last Name
      body.phone || "", // C - Phone
      body.email || "", // D - Email
      "", // E - Entry Date (duplicate column, left blank to match existing data)
      body.timestamp || "", // F - TimeStamp
      body.utmSource || "", // G - utm_source
      body.utmMedium || "", // H - utm_medium
      body.utmCampaign || "", // I - utm_campaign
      body.utmTerm || "", // J - utm_term
      body.utmContent || "", // K - utm_content
      "", // L - Treatment
      body.location || "", // M - Location
      body.pageUrl || "", // N - Page Url
      body.gclid || "", // O - utm_gclid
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
      body.section || "", // AC - Form Section (which part of the site the lead came from)
      body.message || "", // AD - Message
      body.preferredDate || "", // AE - Preferred Date (from the Contact Us appointment form)
    ];

    sheet.appendRow(row);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, message: String(err) });
  }
}

function ensureExtraHeaders(sheet) {
  // Columns AC (29), AD (30) and AE (31). Add each header once if missing.
  if (!sheet.getRange(1, 29).getValue()) {
    sheet.getRange(1, 29).setValue(SECTION_HEADER);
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
