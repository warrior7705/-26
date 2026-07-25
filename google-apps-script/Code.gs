/**
 * SHILP'26 — Google Sheets registration receiver.
 *
 * SETUP: see GOOGLE_SHEETS_SETUP.md in the project root for full
 * step-by-step instructions. Short version:
 *   1. Create a Google Sheet, add a header row (see below).
 *   2. Extensions → Apps Script, delete any starter code, paste this file.
 *   3. Deploy → New deployment → Web app → Execute as: Me,
 *      Who has access: Anyone → Deploy.
 *   4. Copy the Web App URL into public/js/config.js -> CONFIG.sheetWebAppUrl
 *
 * Expected header row in the sheet (row 1):
 *   Timestamp | Name | Phone | Email | Branch/Year | Team Members | Events Selected
 */

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  var data = {};
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: 'Invalid JSON payload' }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  sheet.appendRow([
    new Date(),
    data.name || '',
    data.phone || '',
    data.email || '',
    data.branch_year || '',
    data.team_members || '',
    data.events_selected || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ result: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Lets you sanity-check the deployment by opening the Web App URL directly in a browser.
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "Shilp'26 registration endpoint is live" }))
    .setMimeType(ContentService.MimeType.JSON);
}
