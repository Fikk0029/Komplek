// Ganti dengan ID Google Sheet kamu.
// Contoh URL: https://docs.google.com/spreadsheets/d/ID_SHEET/edit
const SPREADSHEET_ID = "TEMPEL_ID_GOOGLE_SHEET_DI_SINI";

// Tab yang boleh dibaca website publik.
// Jangan masukkan dues atau transactions sebelum akses admin siap.
const PUBLIC_SHEETS = [
  "activities",
  "agenda",
  "services",
  "gallery",
  "contacts",
  "documents",
  "settings"
];

function doGet(e) {
  const params = e && e.parameter ? e.parameter : {};
  const action = params.action || "health";

  try {
    if (action === "health") {
      return output_({
        ok: true,
        message: "API Puri Asri 3 aktif"
      });
    }

    if (action === "public") {
      const data = {};

      PUBLIC_SHEETS.forEach(function(sheetName) {
        data[sheetName] = readSheet_(sheetName);
      });

      return output_({
        ok: true,
        data: data
      });
    }

    if (action === "sheet") {
      const sheetName = params.name || "";

      if (PUBLIC_SHEETS.indexOf(sheetName) === -1) {
        return output_({
          ok: false,
          error: "Sheet tidak tersedia untuk akses publik"
        });
      }

      return output_({
        ok: true,
        sheet: sheetName,
        rows: readSheet_(sheetName)
      });
    }

    return output_({
      ok: false,
      error: "Action tidak dikenal"
    });

  } catch (error) {
    return output_({
      ok: false,
      error: error.message
    });
  }
}

function readSheet_(sheetName) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    throw new Error("Tab tidak ditemukan: " + sheetName);
  }

  const values = sheet.getDataRange().getDisplayValues();

  if (values.length === 0) {
    return [];
  }

  const headers = values.shift().map(function(header) {
    return String(header).trim();
  });

  return values
    .filter(function(row) {
      return row.some(function(cell) {
        return cell !== "";
      });
    })
    .map(function(row) {
      const item = {};

      headers.forEach(function(header, index) {
        if (header) {
          item[header] = row[index] || "";
        }
      });

      return item;
    });
}

function output_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
