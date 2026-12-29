/**
 * Saves SavingSooner sign-ups in the Google Sheet this script belongs to.
 * Setup steps are in the README under "Sign-up form".
 *
 * @OnlyCurrentDoc
 */

const SHEET_NAME = "Sign-ups";
const HEADERS = ["Received", "School", "Rising grade", "Email", "Message"];

/** Run once by hand. Makes the tab and prints the secret to copy into Vercel. */
function setup() {
  const properties = PropertiesService.getScriptProperties();
  if (!properties.getProperty("SECRET")) {
    properties.setProperty("SECRET", Utilities.getUuid() + Utilities.getUuid());
  }
  getSignupSheet();
  console.log("SIGNUP_SHEET_SECRET: " + properties.getProperty("SECRET"));
}

function doPost(event) {
  try {
    const data = JSON.parse(event.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || data.secret !== secret) return reply(false);

    getSignupSheet().appendRow([
      new Date(),
      asText(data.school),
      asText(data.grade),
      asText(data.email),
      asText(data.message),
    ]);
    return reply(true);
  } catch (error) {
    console.error(error);
    return reply(false);
  }
}

function getSignupSheet() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  const existing = file.getSheetByName(SHEET_NAME);
  if (existing) return existing;
  const sheet = file.insertSheet(SHEET_NAME);
  sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1);
  return sheet;
}

/** The leading apostrophe stops Sheets from running typed text as a formula. */
function asText(value) {
  const text = String(value || "");
  return /^[=+\-@']/.test(text) ? "'" + text : text;
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(
    ContentService.MimeType.JSON,
  );
}
