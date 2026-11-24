---
title: Guia de Versionamento do Protocolo
sidebar_label: Guia de Versionamento
description: Como o Idiomark gerencia versões e extensões do protocolo
---

# Guia de Versionamento do Protocolo

Este documento explica como o Idiomark gerencia versões, extensões e documentação para garantir clareza, estabilidade e extensibilidade.

## Visão Geral

O Idiomark segue um **modelo de versionamento de trilha dupla** inspirado em padrões da indústria como RFCs da IETF, PEPs do Python e EIPs do Ethereum:

1. **Versões do Protocolo Central** - A especificação fundamental do Idiomark (versionamento semântico)
2. **Propostas de Aprimoramento do Idiomark (PEPs)** - Extensões e variantes do protocolo central

## Versionamento do Protocolo Central

### Versionamento Semântico

O Idiomark central usa [Semantic Versioning 2.0.0](https://semver.org/):

```
MAJOR.MINOR.PATCH
```

- **MAJOR** (v1.0 → v2.0): Breaking changes na especificação central
- **MINOR** (v1.0 → v1.1): Adições de recursos compatíveis com versões anteriores
- **PATCH** (v1.0.0 → v1.0.1): Correções de bugs compatíveis com versões anteriores

### Ciclo de Vida das Versões

Cada versão major/minor segue este ciclo de vida:

```
Draft → Review → Stable → Superseded → Deprecated
```

| Status         | Descrição                        | Nível de Suporte       |
| -------------- | ---------------------------------- | ------------------- |
| **Draft**      | Em desenvolvimento ativo           | Apenas experimental   |
| **Review**     | Recursos completos, aguardando feedback | Testes beta        |
| **Stable**     | Pronto para produção, recomendado      | Suporte completo        |
| **Superseded** | Substituído por versão mais nova          | Apenas manutenção    |
| **Deprecated** | Fim de vida anunciado              | Apenas correções de segurança |

### Versões Atuais

| Versão  | Status     | Lançada   | Data EOL   |
| -------- | ---------- | ---------- | ---------- |
| **v2.0** | Draft      | TBD        | -          |
| **v1.0** | Stable     | 2025-01-15 | TBD        |
| **v0.0** | Superseded | 2024-06-01 | 2026-06-01 |

## Propostas de Aprimoramento do Idiomark (PEPs)

### O que é um PEP?

Um **PEP** é um documento de design que:

- Estende o protocolo central do Idiomark para casos de uso específicos
- Mantém compatibilidade com versões anteriores da spec central
- Declara quais versões do protocolo central exige
- Tem sua própria versão e ciclo de vida independentes

### Numeração dos PEPs

Os PEPs são numerados sequencialmente a partir de 0:

- **PEP-0**: Idiomark-Fun (Viral/Experimental)
- **PEP-1**: IdiomarkD (Extensão de Desenvolvimento)
- **PEP-2**: IdiomarkH (Extensão de Saúde) [Draft]
- **PEP-3**: IdiomarkA (Extensão de Analytics) [Draft]

### Estrutura de um PEP

Cada PEP segue este template:

```markdown
---
pep: <number>
title: <descriptive title>
status: Draft | Review | Final | Active | Withdrawn | Rejected
type: Standards Track | Informational | Process
created: <YYYY-MM-DD>
requires: Idiomark v<X.Y>+
replaces: <PEP number(s)> (optional)
superseded-by: <PEP number(s)> (optional)
---

# Abstract

Brief (200-word) summary of the proposal.

# Motivation

Why does this extension exist? What problem does it solve?

# Specification

Technical details of the extension.

# Rationale

Design decisions and alternatives considered.

# Backwards Compatibility

How does this interact with the core protocol?

# Reference Implementation

Link to working code demonstrating the extension.

# Security Considerations

Potential security implications.

# Copyright

License information.
```

### Fluxo de Status dos PEPs

```
Draft → Review → Final → Active
  ↓       ↓
Withdrawn  Rejected
```

| Status        | Descrição                                          |
| ------------- | ---------------------------------------------------- |
| **Draft**     | Trabalho em andamento, não pronto para revisão               |
| **Review**    | Proposta completa aguardando feedback da comunidade         |
| **Final**     | Especificação aceita e finalizada                 |
| **Active**    | Final + implementação de referência ativamente mantida |
| **Withdrawn** | Autor retirou a proposta                         |
| **Rejected**  | Comunidade rejeitou a proposta                      |

### Tipos de PEP

| Tipo                | Propósito                     | Exemplo              |
| ------------------- | --------------------------- | -------------------- |
| **Standards Track** | Novos recursos/extensões     | IdiomarkD, IdiomarkH           |
| **Informational**   | Padrões de design, diretrizes | Guia de boas práticas |
| **Process**         | Mudanças na governança do Idiomark   | O próprio processo de PEPs   |

## Estratégia de Controle de Versões

### Para o Protocolo Central

**Estrutura do Repositório:**

```
docs/whitepaper/
├── v0/                 # Genesis version (historical)
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
├── v1/                 # Current stable version
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
└── v2/                 # Future vision
    ├── index.md
    ├── specification.md
    ├── architecture.md
    └── examples.md
```

**Regra de Imutabilidade:**

- Uma vez que uma versão é marcada como **Stable**, seus arquivos de especificação são **imutáveis**
- Correções de bugs vão para documentos de errata, não para a spec original
- Breaking changes exigem uma nova versão major

### Para os PEPs

**Estrutura do Repositório:**

```
docs/whitepaper/peps/
├── pep-0000.md         # PEP-0: Idiomark-Fun
├── pep-0001.md         # PEP-1: IdiomarkD
├── pep-0002.md         # PEP-2: IdiomarkH (Draft)
├── pep-0003.md         # PEP-3: IdiomarkA (Draft)
└── template.md         # PEP template for new proposals
```

**Versionamento:**

- Cada PEP tem sua própria versão (por exemplo, IdiomarkD v1.2)
- Os PEPs declaram compatibilidade com versões do protocolo central
- Exemplo: `requires: Idiomark v1.0+` significa "funciona com v1.0 e posteriores"

## Navegação da Documentação

### Estrutura de Menu do Docusaurus

```
📜 Idiomark Whitepaper
├── 📘 Core Protocol
│   ├── v0.0 (Genesis)
│   ├── v1.0 (Current) ⭐
│   └── v2.0 (Vision)
│
└── 🧩 Extensions (PEPs)
    ├── PEP-0: Idiomark-Fun (Viral)
    ├── PEP-1: IdiomarkD (Development)
    ├── PEP-2: IdiomarkH (Healthcare) [Draft]
    └── PEP-3: IdiomarkA (Analytics) [Draft]
```

### Estrutura de URLs

```
/docs/whitepaper/v1/                    # Core protocol v1.0
/docs/whitepaper/v2/                    # Core protocol v2.0
/docs/whitepaper/peps/pep-0000          # PEP-0: Idiomark-Fun
/docs/whitepaper/peps/pep-0001          # PEP-1: IdiomarkD
```

## Como Propor uma Nova Extensão {#how-to-propose-a-new-extension}

### 1. Verifique os PEPs Existentes

Antes de criar um novo PEP, revise as propostas existentes para evitar duplicação.

### 2. Rascunhe Seu PEP

Use o [template de PEP](./peps/template.md) para estruturar sua proposta.

### 3. Envie para Revisão

Abra um pull request com o rascunho do seu PEP em `docs/whitepaper/peps/`.

### 4. Feedback da Comunidade

Interaja com o feedback e itere sobre sua proposta.

### 5. Aprovação Final

Uma vez alcançado o consenso, o PEP passa para o status **Final**.

## Exemplos do Mundo Real

### Abordagem do Ethereum

- **Yellow Paper**: Especificação do protocolo central
- **EIPs**: Extensões e melhorias
  - EIP-20: Padrão de Tokens
  - EIP-721: Padrão de NFTs
  - EIP-1559: Mercado de Taxas

### Abordagem do Python

- **Especificação da Linguagem**: Python central
- **PEPs**: Propostas de aprimoramento
  - PEP-8: Guia de Estilo
  - PEP-484: Type Hints
  - PEP-3156: Async/Await

### Abordagem HTTP/IETF

- **RFCs centrais**: HTTP/1.1 (RFC 2616), HTTP/2 (RFC 7540)
- **RFCs de extensão**: WebSockets (RFC 6455), CORS (RFC 6454)

## Benefícios deste Modelo

✅ **Um Whitepaper Canônico** - Sem confusão sobre "qual whitepaper do Idiomark"
✅ **Mecanismo Claro de Extensão** - PEPs para variantes e casos de uso
✅ **Controle de Versões Profissional** - Versionamento semântico para estabilidade
✅ **Escalabilidade** - Fácil adicionar novas extensões sem poluir a documentação central
✅ **Alinhamento com a Indústria** - Segue padrões consagrados de protocolos importantes

## FAQ

### P: O IdiomarkD é um protocolo separado?

**R:** Não. O IdiomarkD é uma **extensão** do protocolo central do Idiomark (PEP-1). Ele adiciona recursos específicos de desenvolvimento permanecendo totalmente compatível com o Idiomark v1.0.

### P: Posso usar o Idiomark v1.0 e o IdiomarkD juntos?

**R:** Sim! O IdiomarkD requer Idiomark v1.0+ e o estende. Você pode usar os recursos do Idiomark central junto com os recursos do IdiomarkD.

### P: O que acontece quando o Idiomark v2.0 for lançado?

**R:** O Idiomark v1.0 passa para o status **Superseded**, mas continua suportado. As extensões (PEPs) declararão compatibilidade com o v2.0 à medida que forem atualizadas.

### P: Como sei qual versão usar?

**R:** Use a versão **Stable** mais recente do protocolo central (atualmente v1.0). Para extensões, escolha PEPs que correspondam ao seu caso de uso.

### P: Posso criar meu próprio PEP?

**R:** Com certeza! Siga o [processo de proposta de PEP](#how-to-propose-a-new-extension) para submeter sua extensão à revisão da comunidade.

## Documentação Relacionada

- [Especificação do Protocolo Central](./v1/specification.md)
- [Template de PEP](./peps/template.md)
- [Guia de Contribuição](../contributing.md)
- [Roadmap](../roadmap.md)

---

**Última Atualização:** 2026-02-14  
**Status:** Documento Vivo  
**Mantenedores:** Idiomark Core Team
