function resolverDestinatariosEnvioNormal(marcaOriginal) {
  if (String(marcaOriginal || "").trim() === "Comunicação Interna") {
    return {
      to: CONFIG.EMAILS.COMUNICACAO_INTERNA,
      bcc: CONFIG.EMAILS.BCC_PADRAO
    };
  }

  return {
    to: CONFIG.EMAILS.PADRAO,
    bcc: null
  };
}

function resolverDestinatariosReenvio(marcaOriginal) {
  if (String(marcaOriginal || "").trim() === "Comunicação Interna") {
    return {
      to: CONFIG.EMAILS.REENVIO_COMUNICACAO_INTERNA,
      bcc: CONFIG.EMAILS.BCC_PADRAO
    };
  }

  return {
    to: CONFIG.EMAILS.REENVIO_PADRAO,
    bcc: CONFIG.EMAILS.BCC_PADRAO
  };
}

function enviarEmailBriefing(emailData) {
  MailApp.sendEmail({
    to: emailData.to,
    bcc: emailData.bcc,
    subject: emailData.subject,
    htmlBody: emailData.htmlBody
  });
}