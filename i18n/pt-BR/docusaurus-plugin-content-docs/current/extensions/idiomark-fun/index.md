---
title: Idiomark-Fun
sidebar_label: Idiomark-Fun
description: Ferramenta viral de criação de perfis de personalidade para GitHub e Twitter
---

# Idiomark-Fun

O Idiomark-Fun é uma aplicação web leve e sem estado que gera perfis de personalidade a partir de dados públicos do GitHub e do Twitter. Foi projetada como uma **porta de entrada viral** para o ecossistema Idiomark.

:::info Design vs. Uso

- **Documentos de design:** o [Whitepaper do Idiomark-Fun](/whitepaper/idiomark-fun-v0) explica a arquitetura e as decisões de design
- **Governança:** o [PEP-0](/whitepaper/peps/pep-0000) é a proposta original
- **Este guia:** como usar o Idiomark-Fun

:::

## Início rápido

### Interface web

Acesse [fun.idiomark.org](https://fun.idiomark.org) (ou `http://localhost:3000/playground/idiomark-fun` localmente):

1. Selecione a fonte: **GitHub** ou **Twitter**
2. Digite o nome de usuário/handle
3. Clique em **Mint Profile**
4. Baixe no formato de sua preferência

### API

**Endpoint:** `POST /api/mint`

```bash
curl -X POST https://fun.idiomark.org/api/mint \
  -H "Content-Type: application/json" \
  -d '{
    "source": "github",
    "query": "torvalds",
    "options": {
      "limit": 100
    }
  }'
```

**Resposta:**

```json
{
  "success": true,
  "data": {
    "personality": { /* objeto de personalidade Idiomark */ },
    "metadata": {
      "samples_analyzed": 150,
      "sources": ["github"],
      "generated_at": "2026-02-14T12:00:00Z",
      "confidence": 0.85
    },
    "fun": {
      "roast": "Your commits have more exclamation points than a teenager's texts!!!",
      "facts": [
        "Uses 🔥 52 times. It's fine. Everything's fine.",
        "Commits 40% more on Fridays (TGIF?)"
      ],
      "spiciness": 72
    },
    "exports": {
      "tavern_card": { /* card Silly Tavern V2 */ },
      "idiomark_file": { /* arquivo Idiomark padrão */ },
      "system_prompt": "You are an AI coding assistant...",
      "markdown": "# Personality Profile..."
    }
  }
}
```

## Formatos de exportação

### 1. Card Silly Tavern

Conformidade total com a spec V2/V3, com dados Idiomark em `extensions.idiomark`:

```json
{
  "spec": "chara_card_v2",
  "spec_version": "2.0",
  "data": {
    "name": "username",
    "description": "Uses 🔥 way too much • Idiomark profile",
    "extensions": {
      "idiomark": {
        "idiomark": "1.0.0",
        "personality": { /* objeto Idiomark completo */ }
      }
    }
  }
}
```

### 2. System Prompt

Cole diretamente no Cursor, VS Code ou qualquer interface de LLM:

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0
- Humor: 0.6/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high

When generating code:
1. Match tone and personality
2. Use similar sentence structures
3. Reflect values and communication style
```

### 3. Arquivo Idiomark

Formato padrão Idiomark 1.0.0 para ferramentas futuras:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    "voice": { /* ... */ },
    "domains": [ /* ... */ ],
    "values": [ /* ... */ ]
  },
  "metadata": {
    "source": "github",
    "generated_at": "2026-02-14T12:00:00Z"
  }
}
```

### 4. Markdown

Resumo compatível com README do GitHub, com seções estilizadas com emojis.

## Camada de diversão

A camada de diversão impulsiona o engajamento por meio de:

### Roasts

Insultos brincalhões baseados em padrões, derivados dos traços de personalidade:

| Traço | Padrão de roast |
|-------|---------------|
| Baixa formalidade (`<0.3`) | Piadas casuais/shorts |
| Alta formalidade (`>0.7`) | Piadas formais/rígidas |
| Uso alto de emojis | "Isso é um commit ou uma rave?" |
| Sarcasmo alto (`>0.7`) | "Seus commits têm sinceridade negativa" |

### Fatos divertidos

Detecção de anomalias estatísticas:

- **Obsessão por sexta-feira**: "Commits 40% more on Fridays (TGIF?)"
- **Vício em emojis**: "Uses 🔥 52 times. It's fine."
- **Credencial de poliglota**: "Fluent in 9 languages. Jack of all trades?"

### Medidor de picância

Escala de 0 a 100 baseada nos traços de personalidade:

```
score = 50  // Base
+20 if casual    -10 if formal
+15 if humorous  +25 if sarcastic
+20 if emoji-heavy
```

## Privacidade

**NÃO armazenamos:**
- ❌ Perfis de personalidade gerados
- ❌ Consultas de usuários (quais nomes de usuário foram pesquisados)
- ❌ Endereços IP além da janela de limite de taxa

**Armazenamos:**
- ✅ Contadores de limite de taxa (efêmeros, TTL de 5 minutos)
- ✅ Payloads de URLs de compartilhamento (criptografados, expiram em 24 horas)

## Limites de taxa

- 10 requisições por minuto por IP
- Erros de limite de taxa incluem segundos em `retry_after`

## Desenvolvimento local

```bash
# Terminal 1: aplicação web
cd web && pnpm dev

# Terminal 2: API do Idiomark-Fun (se não estiver usando a API principal)
cd packages/fun-api && pnpm dev
```

**Portas:**
- Web: `3000`
- API do Idiomark-Fun: `3002`

## Relacionados

- [Whitepaper do Idiomark-Fun](/whitepaper/idiomark-fun-v0) - Arquitetura e design
- [PEP-0](/whitepaper/peps/pep-0000) - Proposta original
- [Silly Tavern](https://docs.sillytavern.app/) - Formato de character card
