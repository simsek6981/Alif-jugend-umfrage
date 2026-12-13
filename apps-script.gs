// In Google Sheets: Erweiterungen > Apps Script, diesen Code einfügen, als Web-App bereitstellen.

function doPost(e) {
  const p = e.parameter;
  if (p.website) return ContentService.createTextOutput("ok"); // Spam-Falle ausgefüllt -> verwerfen

  const thema = clean(p.thema, 200);
  if (!thema) return ContentService.createTextOutput("leer");

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(["Zeitpunkt", "Konu", "Hatip", "Not"]);
    sheet.appendRow([new Date(), thema, clean(p.hatip, 200), clean(p.notiz, 1000)]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

// Kürzt und verhindert, dass Eingaben in Excel/Sheets als Formel ausgeführt werden.
function clean(value, max) {
  const s = String(value || "").trim().slice(0, max);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}
