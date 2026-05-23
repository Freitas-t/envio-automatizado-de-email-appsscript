function montarTemplateBriefing(briefing) {
  return `
    <p><strong>Novo briefing recebido:</strong> ${briefing.marcaFinal}</p>

    <p><strong>Responsável:</strong> ${briefing.responsavel}</p>

    <p><strong>Período da campanha:</strong><br>
    Data de entrega: ${formatarData(briefing.entregaInterna)}<br>
    Início: ${formatarData(briefing.inicioCampanha)} e término: ${formatarData(briefing.fimCampanha)}</p>

    <p><strong>Peças de comunicação:</strong><br>
    ${briefing.pecas}</p>

    <p><strong>Rotas e preços:</strong><br>
    ${briefing.rotas || "n/a"}</p>

    <p><strong>Resumo do briefing:</strong><br>
    ${quebrarLinhasHtml(briefing.resumo)}</p>

    ${montarBlocoAnexos(briefing.anexo)}

    ${montarBlocoObservacoes(briefing.observacoes)}
  `;
}

function montarBlocoAnexos(anexo) {
  if (!anexo) {
    return "";
  }

  var links = separarItensMultiplos(anexo)
    .map(function (link, index) {
      return `<a href="${link}" target="_blank">Clique aqui (${index + 1})</a>`;
    })
    .join("<br>");

  return `
    <p><strong>Anexo:</strong><br>
    ${links}
    </p>
  `;
}

function montarBlocoObservacoes(observacoes) {
  if (!observacoes) {
    return "";
  }

  var itens = separarItensMultiplos(observacoes)
    .map(function (item, index) {
      if (ehUrl(item)) {
        return `<a href="${item}" target="_blank">Clique aqui (${index + 1})</a>`;
      }

      return quebrarLinhasHtml(item);
    })
    .join("<br>");

  return `
    <p><strong>Observações:</strong><br>
    ${itens}
    </p>
  `;
}