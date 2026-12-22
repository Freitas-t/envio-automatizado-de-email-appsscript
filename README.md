# Automação de Distribuição de Briefings — Google Apps Script

Solução desenvolvida para automatizar o processamento e o envio de briefings de campanhas por e-mail, utilizando informações estruturadas em formulários e planilhas do Google Workspace.

## Contexto do projeto

Desenvolvido a partir de uma necessidade operacional real, o sistema automatiza a distribuição de briefings de campanhas, centralizando informações e direcionando comunicações aos responsáveis conforme regras de negócio predefinidas.

## Funcionalidades

- Processamento automático de respostas de formulários.
- Identificação e agrupamento de marcas.
- Seleção de destinatários conforme o tipo de comunicação.
- Geração dinâmica de e-mails em HTML.
- Formatação automática de datas e prazos.
- Organização de links para materiais de referência e anexos.
- Tratamento de observações complementares.
- Reenvio manual do último briefing registrado.
- Configuração centralizada de destinatários e parâmetros.

## Arquitetura da solução

```text
       Google Forms
             ↓
       Google Sheets
             ↓
  Gatilho do Google Apps Script
             ↓
  Processamento do briefing
             ↓
  Aplicação das regras de negócio
             ↓
  Composição da mensagem HTML
             ↓
      Envio via MailApp
```

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| Google Apps Script | Automação e processamento |
| Google Forms | Recebimento de informações |
| Google Sheets | Armazenamento de dados |
| JavaScript | Regras de negócio |
| HTML | Composição das mensagens |
| MailApp | Envio automatizado de e-mails |

## Estrutura do projeto

```text
envio-automatizado-de-email-appsscript/
├── mock/
│   └── exemplo-planilha.csv
├── src/
│   ├── ambienteDeTestes.gs
│   ├── appsscript.json
│   ├── brand_service.gs
│   ├── briefing_service.gs
│   ├── config.gs
│   ├── date_utils.gs
│   ├── email_service.gs
│   ├── sheet_service.gs
│   ├── template_service.gs
│   ├── text_utils.gs
│   └── trigger.gs
└── README.md
```

A estrutura modular separa as responsabilidades de leitura, processamento, formatação, configuração e envio, facilitando a manutenção e adaptação para diferentes contextos operacionais.

## Benefícios da solução

- Redução de atividades manuais.
- Padronização das comunicações.
- Centralização das regras de distribuição.
- Agilidade no compartilhamento de briefings.
- Redução do risco de direcionamento incorreto.

## Status do projeto

**Implementado, entregue e em utilização no ambiente corporativo.**

## Autor

**Thalles Teixeira**  
Analista de Sistemas Jr. | Automação de Processos e Integrações

[LinkedIn](https://www.linkedin.com/in/thalles-teixeira-9597202a4/)
