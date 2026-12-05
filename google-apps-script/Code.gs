function doGet(e) {
  const sheet = getStutiDataSheet_();
  const data = sheet.getDataRange().getValues();
  const headers = data[0] || [];
  const rows = data.slice(1);
  const viewCounts = getStutiViewCounts_();
  const uniqueViewCounts = getUniqueStutiViewCounts_();
  const stutis = rows.map((row) => {
    const stuti = {};
    headers.forEach((header, i) => { stuti[header] = row[i]; });
    stuti.views = viewCounts[stuti.id] || 0;
    stuti.uniqueViews = uniqueViewCounts[stuti.id] || 0;
    return stuti;
  });

  return ContentService.createTextOutput(JSON.stringify(stutis))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const params = e.parameter || {};

  if (params.action === 'view' && params.id) {
    recordStutiView_(params.id, params.visitor_id || '');
    return jsonOutput_({ success: true });
  }

  if (params.action === 'delete' && params.id) {
    const sheet = getStutiDataSheet_();
    const data = sheet.getDataRange().getValues();

    for (let i = data.length - 1; i >= 1; i--) {
      if (data[i][0] === params.id) {
        sheet.deleteRow(i + 1);
        break;
      }
    }

    return jsonOutput_({ success: true });
  }

  const stuti = JSON.parse(e.postData.contents);
  const sheet = getStutiDataSheet_();
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === stuti.id) {
      sheet.getRange(i + 1, 1, 1, 8).setValues([[
        stuti.id,
        stuti.title,
        stuti.deity,
        stuti.category,
        stuti.language,
        stuti.author_name,
        JSON.stringify(stuti.pages),
        new Date()
      ]]);
      return jsonOutput_({ success: true, updated: true });
    }
  }

  sheet.appendRow([
    stuti.id,
    stuti.title,
    stuti.deity,
    stuti.category,
    stuti.language,
    stuti.author_name,
    JSON.stringify(stuti.pages),
    new Date()
  ]);
  return jsonOutput_({ success: true, created: true });
}

function recordStutiView_(id, visitorId) {
  const stutiId = String(id);
  const rawBrowserId = String(visitorId || '');
  const browserId = rawBrowserId && rawBrowserId.length <= 128
    ? hashVisitorId_(rawBrowserId)
    : '';
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    incrementCount_(getStutiViewsSheet_(), stutiId, 1);

    if (browserId) {
      const sheet = getUniqueStutiViewersSheet_();
      const lastRow = sheet.getLastRow();
      const rows = lastRow > 1 ? sheet.getRange(2, 1, lastRow - 1, 2).getValues() : [];
      const alreadyCounted = rows.some((row) =>
        String(row[0]) === stutiId && String(row[1]) === browserId);
      if (!alreadyCounted) sheet.appendRow([stutiId, browserId, new Date()]);
    }
  } finally {
    lock.releaseLock();
  }
}

function incrementCount_(sheet, id, amount) {
  const lastRow = sheet.getLastRow();
  const rows = lastRow > 1 ? sheet.getRange(2, 1, lastRow - 1, 2).getValues() : [];
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]) === id) {
      const count = Number(rows[i][1]) || 0;
      sheet.getRange(i + 2, 2).setValue(count + amount);
      sheet.getRange(i + 2, 3).setValue(new Date());
      return;
    }
  }
  sheet.appendRow([id, amount, new Date()]);
}

function hashVisitorId_(visitorId) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, visitorId);
  return bytes.map((byte) => ('0' + (byte & 0xFF).toString(16)).slice(-2)).join('');
}

function getStutiViewCounts_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Stuti Views');
  if (!sheet || sheet.getLastRow() < 2) return {};

  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues();
  const counts = {};
  rows.forEach((row) => { counts[String(row[0])] = Number(row[1]) || 0; });
  return counts;
}

function getUniqueStutiViewCounts_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Unique Stuti Viewers');
  if (!sheet || sheet.getLastRow() < 2) return {};

  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues();
  const counts = {};
  rows.forEach((row) => {
    const id = String(row[0]);
    counts[id] = (counts[id] || 0) + 1;
  });
  return counts;
}

function getStutiDataSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const activeSheet = spreadsheet.getActiveSheet();
  if (activeSheet.getName() !== 'Stuti Views' && hasStutiHeaders_(activeSheet)) {
    return activeSheet;
  }

  const dataSheet = spreadsheet.getSheets().find((sheet) =>
    sheet.getName() !== 'Stuti Views' && hasStutiHeaders_(sheet));
  if (!dataSheet) {
    throw new Error('Could not find the stuti data sheet with id and title headers.');
  }
  return dataSheet;
}

function hasStutiHeaders_(sheet) {
  if (sheet.getLastRow() < 1 || sheet.getLastColumn() < 2) return false;
  const headers = sheet.getRange(1, 1, 1, 2).getValues()[0];
  return headers[0] === 'id' && headers[1] === 'title';
}

function getStutiViewsSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName('Stuti Views');
  if (!sheet) {
    sheet = spreadsheet.insertSheet('Stuti Views');
    sheet.appendRow(['id', 'views', 'updated_at']);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id', 'views', 'updated_at']);
  }
  return sheet;
}

function getUniqueStutiViewersSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName('Unique Stuti Viewers');
  if (!sheet) {
    sheet = spreadsheet.insertSheet('Unique Stuti Viewers');
    sheet.appendRow(['stuti_id', 'browser_id', 'first_viewed_at']);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(['stuti_id', 'browser_id', 'first_viewed_at']);
  }
  return sheet;
}

function jsonOutput_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
