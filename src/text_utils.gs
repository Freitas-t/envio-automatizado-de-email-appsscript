function separarItensMultiplos(texto) {
  return String(texto || "")
    .split(/[\n;,]+/)
    .map(function (item) {
      return item.trim();
    })
    .filter(function (item) {
      return item;
    });
}

function quebrarLinhasHtml(texto) {
  return String(texto || "").replace(/\n/g, "<br>");
}

function ehUrl(texto) {
  return /^https?:\/\/\S+$/i.test(String(texto || ""));
}