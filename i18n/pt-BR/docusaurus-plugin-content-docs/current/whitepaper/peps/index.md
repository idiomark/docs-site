---
title: Propostas de Aprimoramento do Idiomark (PEPs)
sidebar_label: Visão Geral dos PEPs
description: Extensões e variantes do núcleo do Idiomark
---

# Propostas de Aprimoramento do Idiomark (PEPs)

As Propostas de Aprimoramento do Idiomark (PEPs) são documentos de design que estendem o núcleo do Idiomark para casos de uso, domínios ou comunidades específicas. Cada PEP mantém compatibilidade com versões anteriores da especificação central enquanto adiciona recursos especializados.

## O que é um PEP?

Um **PEP** é:

- ✅ Uma **extensão** do núcleo do Idiomark
- ✅ **Compatível com versões anteriores** do Idiomark v1.0+
- ✅ **Versionado de forma independente** da spec central
- ✅ **Impulsionado pela comunidade** e aberto a propostas

Um PEP **não** é:

- ❌ Um substituto do protocolo central
- ❌ Uma breaking change no Idiomark
- ❌ Uma especificação proprietária ou fechada

## PEPs Ativos {#active-peps}

### Standards Track

Estes PEPs definem novos recursos e extensões do protocolo:

| PEP                 | Título      | Status | Descrição                                                     |
| ------------------- | ----------- | ------ | ------------------------------------------------------------- |
| [PEP-0](/whitepaper/peps/pep-0000) | **Idiomark-Fun** | Final  | Ferramenta viral de cunhagem de personalidade para GitHub/Twitter |
| [PEP-1](/whitepaper/peps/pep-0001) | **IdiomarkD**    | Active | Extensão de desenvolvimento (estilo de código, fluxo de trabalho, ferramentas) |
| [PEP-2](/whitepaper/peps/pep-0002) | **IdiomarkH**    | Draft  | Extensão de saúde (comunicação com pacientes, letramento em saúde) |
| [PEP-3](/whitepaper/peps/pep-0003) | **IdiomarkA**    | Draft  | Extensão de analytics (rastreamento temporal, métricas comparativas)  |

### Informativos

Estes PEPs fornecem diretrizes e boas práticas:

| PEP | Título          | Status | Descrição                             |
| --- | -------------- | ------ | ------------------------------------- |
| TBD | Boas Práticas | -      | Diretrizes para implementação do Idiomark     |
| TBD | Guia de Segurança | -      | Considerações de segurança para ferramentas Idiomark |

## Definições de Status dos PEPs

| Status        | Significado                                          |
| ------------- | ---------------------------------------------------- |
| **Draft**     | Trabalho em andamento, não pronto para produção           |
| **Review**    | Proposta completa aguardando feedback da comunidade         |
| **Final**     | Especificação aceita e finalizada                 |
| **Active**    | Final + implementação de referência ativamente mantida |
| **Withdrawn** | Autor retirou a proposta                         |
| **Rejected**  | Comunidade rejeitou a proposta                      |

## Como Usar os PEPs

### Para Usuários

**Escolha os PEPs com base no seu caso de uso:**

- 🎮 **Construindo uma ferramenta viral?** → Use o PEP-0 (Idiomark-Fun)
- 💻 **Aplicação focada em desenvolvedores?** → Use o PEP-1 (IdiomarkD)
- 🏥 **Aplicação de saúde?** → Use o PEP-2 (IdiomarkH) [Draft]
- 📊 **Plataforma de analytics?** → Use o PEP-3 (IdiomarkA) [Draft]

**Os PEPs são modulares** - você pode combinar vários PEPs em um único perfil:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* development traits */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### Para Desenvolvedores

**Implementando suporte a PEPs:**

1. **Comece pelo Idiomark central** - Implemente o Idiomark v1.0 primeiro
2. **Adicione extensões de PEPs** - Faça parse dos campos `extensions.<pep-name>`
3. **Degradação graciosa** - Ignore PEPs desconhecidos
4. **Valide os schemas** - Use validadores específicos de cada PEP

**Exemplo:**

```typescript
import { validateIdiomark } from "@idiomark/validator";
import { validateIdiomarkD } from "@idiomark/idiomarkd";

const profile = JSON.parse(idiomarkFile);

// Validate core Idiomark
if (!validateIdiomark(profile)) {
  throw new Error("Invalid Idiomark profile");
}

// Validate IdiomarkD extension (if present)
if (profile.extensions?.idiomarkd) {
  if (!validateIdiomarkD(profile.extensions.idiomarkd)) {
    console.warn("Invalid IdiomarkD extension, ignoring");
    delete profile.extensions.idiomarkd;
  }
}
```

## Propor um Novo PEP

Tem uma ideia para uma extensão do Idiomark? Veja como propô-la:

### 1. Verifique os PEPs Existentes

Revise os [PEPs ativos](#active-peps) para evitar duplicação.

### 2. Use o Template

Comece com o [template de PEP](https://github.com/idiomark/idiomarkengine/blob/main/docs-site/docs/whitepaper/peps/template.md) para estruturar sua proposta.

### 3. Rascunhe Seu PEP

Inclua:

- **Resumo** - Que problema isso resolve?
- **Especificação** - Detalhes técnicos e schema
- **Justificativa** - Por que essa abordagem?
- **Compatibilidade com Versões Anteriores** - Como interage com o Idiomark central?
- **Implementação de Referência** - Código funcional demonstrando a extensão

### 4. Envie para Revisão

Abra um pull request no [repositório do Idiomark](https://github.com/idiomark/idiomarkengine) com o rascunho do seu PEP.

### 5. Feedback da Comunidade

Interaja com o feedback, itere sobre sua proposta e trate as preocupações levantadas.

### 6. Aprovação Final

Uma vez alcançado o consenso, seu PEP passa para o status **Final**.

## Governança dos PEPs

### Quem Pode Propor um PEP?

**Qualquer pessoa!** Os PEPs são impulsionados pela comunidade. Se você tem um caso de uso que o protocolo central não atende, proponha uma extensão.

### Quem Aprova os PEPs?

O **Idiomark Core Team** revisa as propostas com contribuições da comunidade. Critérios de aprovação:

- ✅ Resolve um problema real
- ✅ Mantém compatibilidade com versões anteriores
- ✅ Tem uma implementação de referência (ou um caminho claro para uma)
- ✅ Não duplica PEPs existentes
- ✅ Segue os princípios de design do Idiomark

### PEPs Podem Ser Rejeitados?

Sim. Motivos comuns de rejeição:

- ❌ Quebra a compatibilidade com versões anteriores
- ❌ Restrito demais (melhor como ferramenta, não como PEP)
- ❌ Duplica funcionalidade existente
- ❌ Carece de apoio da comunidade
- ❌ Preocupações de segurança/privacidade

## Princípios de Design para os PEPs

Todos os PEPs devem seguir estes princípios:

### 1. Compatível com Versões Anteriores

Os PEPs **não devem** quebrar implementações Idiomark existentes. Ferramentas que não suportam um PEP devem poder:

- Fazer parse dos campos centrais do Idiomark
- Ignorar a extensão do PEP de forma graciosa
- Funcionar sem os dados do PEP

### 2. Namespaced

Os PEPs vivem no campo `extensions` com um namespace único:

```json
{
  "extensions": {
    "idiomarkd": {
      /* PEP-1 data */
    },
    "idiomarkh": {
      /* PEP-2 data */
    }
  }
}
```

### 3. Versionados de Forma Independente

Cada PEP tem sua própria versão, independente do Idiomark central:

```json
{
  "idiomark": "1.0.0",
  "extensions": {
    "idiomarkd": {
      "version": "1.2.0" // ← PEP-specific version
    }
  }
}
```

### 4. Declarar Requisitos

Os PEPs devem declarar quais versões do Idiomark central exigem:

```yaml
---
pep: 1
requires: Idiomark v1.0+
---
```

### 5. Conscientes de Privacidade

Os PEPs devem:

- Minimizar a coleta de dados sensíveis
- Suportar opt-in/opt-out
- Possibilitar a portabilidade de dados
- Documentar as implicações de privacidade

## Perguntas Frequentes

### P: Posso usar vários PEPs juntos?

**R:** Sim! Os PEPs foram projetados para serem combináveis. Um único perfil pode incluir múltiplas extensões.

### P: E se dois PEPs entrarem em conflito?

**R:** Os PEPs devem ser projetados para evitar conflitos. Se conflitos surgirem, o processo de governança dos PEPs os resolverá.

### P: Posso criar um PEP privado para a minha empresa?

**R:** Sim, mas ele não será um PEP "oficial". Você pode usar o campo `extensions` com seu próprio namespace (por exemplo, `extensions.acme-corp`).

### P: Como sei quais PEPs uma ferramenta suporta?

**R:** As ferramentas devem documentar seu suporte a PEPs. Procure selos como:

- ✅ Suporta Idiomark v1.0
- ✅ Suporta PEP-1 (IdiomarkD)
- ⚠️ Suporte parcial ao PEP-3 (IdiomarkA)

### P: Um PEP pode se tornar parte do protocolo central?

**R:** Sim! Se um PEP ganhar adoção ampla, ele pode ser promovido à spec central em uma futura versão principal (por exemplo, Idiomark v2.0).

## Documentação Relacionada

- [Especificação do Protocolo Central](/whitepaper/v1/specification) - A spec base do Idiomark
- [Guia de Contribuição](/contributing) - Como contribuir com o Idiomark

## Participe

- 💬 **Discuta os PEPs** - Entre no [Discord do Idiomark](https://discord.gg/idiomark)
- 📝 **Proponha um PEP** - Abra um PR com sua proposta
- 🐛 **Reporte Problemas** - Abra bugs sobre PEPs existentes
- ⭐ **Dê uma estrela no GitHub** - Mostre seu apoio

---

**Última Atualização:** 2026-02-14  
**Mantenedores:** Idiomark Core Team
