function processarEnvioFormulario(e) {
  var values = obterLinhaDoEvento(e);
  var briefing = montarBriefing(values);

  briefing.marcaFinal = resolverMarcaFinal(briefing.marcaOriginal);

  var destinatarios = resolverDestinatariosEnvioNormal(briefing.marcaOriginal);
  var htmlMensagem = montarTemplateBriefing(briefing);

  enviarEmailBriefing({
    to: destinatarios.to,
    bcc: destinatarios.bcc,
    subject: montarAssuntoBriefing(briefing.titulo),
    htmlBody: htmlMensagem
  });
}

function processarReenvioUltimaLinha() {
  var values = obterUltimaLinhaDaPlanilhaAtiva();
  var briefing = montarBriefing(values);

  briefing.marcaFinal = resolverMarcaFinal(briefing.marcaOriginal);

  var destinatarios = resolverDestinatariosReenvio(briefing.marcaOriginal);
  var htmlMensagem = montarTemplateBriefing(briefing);

  enviarEmailBriefing({
    to: destinatarios.to,
    bcc: destinatarios.bcc,
    subject: montarAssuntoBriefing(briefing.titulo),
    htmlBody: htmlMensagem
  });
}

function montarBriefing(values) {
  return {
    titulo: values[CONFIG.COLUNAS.TITULO],
    entregaInterna: new Date(values[CONFIG.COLUNAS.ENTREGA_INTERNA]),
    marcaOriginal: values[CONFIG.COLUNAS.MARCA],
    marcaFinal: "",
    responsavel: values[CONFIG.COLUNAS.RESPONSAVEL],
    resumo: values[CONFIG.COLUNAS.RESUMO],
    inicioCampanha: new Date(values[CONFIG.COLUNAS.INICIO_CAMPANHA]),
    fimCampanha: new Date(values[CONFIG.COLUNAS.FIM_CAMPANHA]),
    rotas: values[CONFIG.COLUNAS.ROTAS],
    pecas: values[CONFIG.COLUNAS.PECAS],
    anexo: values[CONFIG.COLUNAS.ANEXO],
    observacoes: values[CONFIG.COLUNAS.OBSERVACOES]
  };
}

function montarAssuntoBriefing(titulo) {
  return "Novo Briefing - " + titulo;
}