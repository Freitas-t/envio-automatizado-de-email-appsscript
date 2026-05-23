function resolverMarcaFinal(marcaOriginal) {
  var marcasTratadas = tratarListaDeMarcas(marcaOriginal);

  var heroes = CONFIG.MARCAS.HEROES.slice().sort();
  var utps = CONFIG.MARCAS.UTPS.slice().sort();

  if (arraysIguais(marcasTratadas, utps)) {
    return "UTPs";
  }

  if (arraysIguais(marcasTratadas, heroes)) {
    return "Heroes";
  }

  return marcaOriginal;
}

function tratarListaDeMarcas(marcaOriginal) {
  return String(marcaOriginal || "")
    .split(",")
    .map(function (marca) {
      return marca.trim();
    })
    .filter(function (marca) {
      return marca;
    })
    .sort();
}

function arraysIguais(a, b) {
  return a.length === b.length && a.every(function (valor, index) {
    return valor === b[index];
  });
}