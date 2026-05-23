function obterLinhaDoEvento(e) {
  var sheet = e.source.getActiveSheet();
  var row = sheet.getLastRow();

  return sheet
    .getRange(row, 1, 1, sheet.getLastColumn())
    .getValues()[0];
}

function obterUltimaLinhaDaPlanilhaAtiva() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var row = sheet.getLastRow();

  return sheet
    .getRange(row, 1, 1, sheet.getLastColumn())
    .getValues()[0];
}