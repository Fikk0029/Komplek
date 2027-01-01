// API prototype untuk operasi admin.
// Ganti dua placeholder berikut sebelum digunakan.
const SPREADSHEET_ID = "1rPQjHEmo46CZRPkzTBIy_evktKkA6BUu09oO3LljqwI";
const API_TOKEN = "GANTI_DENGAN_TOKEN_RAHASIA_MINIMAL_32_KARAKTER";

const PUBLIC_SHEETS = [
  "activities",
  "agenda",
  "services",
  "gallery",
  "contacts",
  "documents",
  "settings"
];

const ADMIN_SHEETS = [
  "activities",
  "transactions",
  "dues",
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
      return output_({ ok: true, message: "API Puri Asri 3 aktif" });
    }

    if (action === "public") {
      const data = {};
      PUBLIC_SHEETS.forEach(function(sheetName) {
        data[sheetName] = readSheet_(sheetName);
      });
      return output_({ ok: true, data: data });
    }

    if (action === "sheet") {
      const sheetName = params.name || "";
      if (PUBLIC_SHEETS.indexOf(sheetName) === -1) {
        return output_({ ok: false, error: "Sheet tidak tersedia untuk publik" });
      }
      return output_({
        ok: true,
        sheet: sheetName,
        rows: readSheet_(sheetName)
      });
    }

    return output_({ ok: false, error: "Action tidak dikenal" });
  } catch (error) {
    return output_({ ok: false, error: error.message });
  }
}

function doPost(e) {
  try {
    const payload = parseBody_(e);

    if (!payload || payload.token !== API_TOKEN) {
      return output_({ ok: false, error: "Unauthorized" });
    }

    const action = String(payload.action || "").toLowerCase();
    const sheetName = String(payload.sheet || "");

    if (action === "read") {
      assertAdminSheet_(sheetName);
      return output_({
        ok: true,
        sheet: sheetName,
        rows: readSheet_(sheetName)
      });
    }

    if (action === "add") {
      return addRow_(sheetName, payload.data || {});
    }

    if (action === "update") {
      return updateRow_(sheetName, payload.id, payload.data || {});
    }

    if (action === "delete") {
      return deleteRow_(sheetName, payload.id);
    }

    return output_({
      ok: false,
      error: "Action admin harus read, add, update, atau delete"
    });
  } catch (error) {
    return output_({ ok: false, error: error.message });
  }
}

function parseBody_(e) {
  if (!e) {
    return {};
  }

  if (e.postData && e.postData.contents) {
    const raw = e.postData.contents;

    try {
      return JSON.parse(raw);
    } catch (ignore) {
      // Lanjutkan sebagai form-urlencoded jika bukan JSON.
    }
  }

  const params = e.parameter || {};
  const result = {};

  Object.keys(params).forEach(function(key) {
    result[key] = params[key];
  });

  if (typeof result.data === "string") {
    try {
      result.data = JSON.parse(result.data);
    } catch (ignore) {
      // Biarkan data sebagai string jika bukan JSON.
    }
  }

  return result;
}

function addRow_(sheetName, data) {
  const sheet = getAdminSheet_(sheetName);
  const headers = getHeaders_(sheet);
  const idIndex = findHeaderIndex_(headers, "id");
  const generatedId = Utilities.getUuid();

  const row = headers.map(function(header, index) {
    const dataKey = findDataKey_(data, header);

    if (dataKey !== null) {
      return data[dataKey];
    }

    if (index === idIndex) {
      return generatedId;
    }

    return "";
  });

  sheet.appendRow(row);

  return output_({
    ok: true,
    action: "add",
    sheet: sheetName,
    id: idIndex === -1 ? null : generatedId
  });
}

function updateRow_(sheetName, id, data) {
  const sheet = getAdminSheet_(sheetName);
  const headers = getHeaders_(sheet);
  const idIndex = findHeaderIndex_(headers, "id");

  if (idIndex === -1) {
    throw new Error("Tab " + sheetName + " harus memiliki kolom id untuk update");
  }

  const rowNumber = findRowNumberById_(sheet, idIndex, id);

  if (rowNumber === -1) {
    throw new Error("Data dengan id tersebut tidak ditemukan");
  }

  Object.keys(data).forEach(function(key) {
    const columnIndex = findHeaderIndex_(headers, key);

    if (columnIndex !== -1 && columnIndex !== idIndex) {
      sheet.getRange(rowNumber, columnIndex + 1).setValue(data[key]);
    }
  });

  return output_({
    ok: true,
    action: "update",
    sheet: sheetName,
    id: id
  });
}

function deleteRow_(sheetName, id) {
  const sheet = getAdminSheet_(sheetName);
  const headers = getHeaders_(sheet);
  const idIndex = findHeaderIndex_(headers, "id");

  if (idIndex === -1) {
    throw new Error("Tab " + sheetName + " harus memiliki kolom id untuk delete");
  }

  const rowNumber = findRowNumberById_(sheet, idIndex, id);

  if (rowNumber === -1) {
    throw new Error("Data dengan id tersebut tidak ditemukan");
  }

  sheet.deleteRow(rowNumber);

  return output_({
    ok: true,
    action: "delete",
    sheet: sheetName,
    id: id
  });
}

function readSheet_(sheetName) {
  const sheet = getSheet_(sheetName);
  const values = sheet.getDataRange().getDisplayValues();

  if (values.length === 0) {
    return [];
  }

  const headers = values.shift().map(function(header) {
    return String(header).trim();
  });

  return values.filter(function(row) {
    return row.some(function(cell) { return cell !== ""; });
  }).map(function(row) {
    const item = {};
    headers.forEach(function(header, index) {
      if (header) item[header] = row[index] || "";
    });
    return item;
  });
}

function getSheet_(sheetName) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    throw new Error("Tab tidak ditemukan: " + sheetName);
  }

  return sheet;
}

function getAdminSheet_(sheetName) {
  assertAdminSheet_(sheetName);
  return getSheet_(sheetName);
}

function assertAdminSheet_(sheetName) {
  if (ADMIN_SHEETS.indexOf(sheetName) === -1) {
    throw new Error("Tab tidak diizinkan untuk operasi admin");
  }
}

function getHeaders_(sheet) {
  if (sheet.getLastColumn() === 0) {
    throw new Error("Tab belum memiliki header");
  }

  return sheet.getRange(1, 1, 1, sheet.getLastColumn())
    .getDisplayValues()[0]
    .map(function(header) { return String(header).trim(); });
}

function findHeaderIndex_(headers, name) {
  const target = String(name).toLowerCase();

  for (let index = 0; index < headers.length; index++) {
    if (String(headers[index]).toLowerCase() === target) {
      return index;
    }
  }

  return -1;
}

function findDataKey_(data, header) {
  const target = String(header).toLowerCase();
  const keys = Object.keys(data);

  for (let index = 0; index < keys.length; index++) {
    if (String(keys[index]).toLowerCase() === target) {
      return keys[index];
    }
  }

  return null;
}

function findRowNumberById_(sheet, idIndex, id) {
  const lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    return -1;
  }

  const values = sheet.getRange(2, idIndex + 1, lastRow - 1, 1)
    .getDisplayValues();
  const target = String(id);

  for (let index = 0; index < values.length; index++) {
    if (String(values[index][0]) === target) {
      return index + 2;
    }
  }

  return -1;
}

function output_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
