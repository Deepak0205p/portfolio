/**
 * Paste this into Google Sheets -> Extensions -> Apps Script,
 * then Deploy -> New deployment -> Web app (Execute as: Me, Access: Anyone).
 * Copy the Web App URL into .env.local as GOOGLE_SHEETS_WEBHOOK_URL=...
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Name", "Email", "Phone", "Message"]);
  }

  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.name || "",
    data.email || "",
    data.phone || "",
    data.message || "",
  ]);

  var recipient = data.notifyEmail || "deepakspatel.dev@gmail.com";
  var subject = "New Portfolio Request from " + (data.name || "Visitor");
  var body =
    "You received a new contact request on your portfolio:\n\n" +
    "Name: " + (data.name || "") + "\n" +
    "Email: " + (data.email || "") + "\n" +
    "Phone: " + (data.phone || "") + "\n" +
    "Message:\n" + (data.message || "") + "\n\n" +
    "Saved to spreadsheet at: " + (data.timestamp || new Date().toISOString());

  MailApp.sendEmail(recipient, subject, body);

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true })
  ).setMimeType(ContentService.MimeType.JSON);
}
