function doGet() {
  const result = {
    ok: true,
    message: "API Puri Asri 3 aktif",
    time: new Date().toISOString()
  };

  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}
