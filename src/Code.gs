/**
 * Google Apps Script pavyzdys - Federalinis Rezervas projektas
 * Sukurta naudojant Claude Code ir Clasp
 */

/**
 * Pagrindine funkcija, kuri suveikia atidarius Sheets dokumenta
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Federalinis Rezervas')
    .addItem('Sveikinimas', 'showGreeting')
    .addItem('Dabartinis laikas', 'showCurrentTime')
    .addToUi();
}

/**
 * Rodo sveikinimo pranešimą
 */
function showGreeting() {
  const ui = SpreadsheetApp.getUi();
  ui.alert('Labas!', 'Sveiki atvykę į Federalinis Rezervas projektą!', ui.ButtonSet.OK);
}

/**
 * Rodo dabartinį laiką
 */
function showCurrentTime() {
  const ui = SpreadsheetApp.getUi();
  const now = new Date();
  const timeString = Utilities.formatDate(now, 'Europe/Vilnius', 'yyyy-MM-dd HH:mm:ss');
  ui.alert('Dabartinis laikas', timeString, ui.ButtonSet.OK);
}

/**
 * Testas funkcija, kurią galima paleisti iš Clasp
 */
function testFunction() {
  Logger.log('Testas veikia!');
  Logger.log('Laikas: ' + new Date());
  return 'Testas sėkmingas!';
}

/**
 * Gauti duomenis iš išorinio API (pavyzdys)
 */
function fetchExternalData() {
  try {
    const response = UrlFetchApp.fetch('https://api.exchangerate-api.com/v4/latest/USD');
    const data = JSON.parse(response.getContentText());
    Logger.log('Gavome duomenis: ' + JSON.stringify(data));
    return data;
  } catch (error) {
    Logger.log('Klaida gaunant duomenis: ' + error);
    return null;
  }
}

/**
 * Įrašyti duomenis į Sheet
 * @param {string} sheetName - Sheet pavadinimas
 * @param {Array} data - Duomenų masyvas
 */
function writeToSheet(sheetName, data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);

  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }

  sheet.clear();
  sheet.getRange(1, 1, data.length, data[0].length).setValues(data);

  return 'Duomenys įrašyti į ' + sheetName;
}
