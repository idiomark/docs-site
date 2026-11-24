---
title: Idiomark | Caracterização de Personalidade para IA
description: Um formato padronizado para capturar, armazenar e usar traços de personalidade humana para geração com IA. Crie personalidades de IA consistentes e portáveis.
keywords: [idiomark, personality, ai, protocol, characterization, ai personality, digital twin, portable personality]
sidebar_position: 1
slug: /intro
---

# Idiomark — Caracterização de Personalidade para IA

<div style={{display: 'flex', gap: '0.5rem', marginBottom: '1rem'}}>
  <span style={{
    background: 'rgba(201, 168, 108, 0.15)',
    color: '#C9A86C',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  }}>v1.0 Stable</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>MIT License</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>TypeScript</span>
</div>

**O padrão que faltava para personalidade de IA.** Extraia a sua voz de qualquer plataforma, gere um único arquivo `.idiomark` e use-o com qualquer sistema de IA.

---

## O que é o Idiomark?

O **Idiomark** é um formato de arquivo baseado em JSON que descreve:

- 🗣️ **Voz e tom** — como a pessoa se comunica
- 📝 **Padrões de escrita** — estrutura de frases, uso de emojis, pontuação
- 🧠 **Conhecimento de domínio** — áreas de especialidade e profundidade técnica
- 💭 **Valores e crenças** — com o que a pessoa se importa
- 🧠 **Estilo cognitivo** — como a pessoa pensa e resolve problemas
- 🎭 **Estilo de comunicação** — dinâmicas sociais e padrões de interação
- 🌊 **Traços Big Five** — Abertura, Conscienciosidade, Extroversão, Amabilidade, Neuroticismo

### Por que o Idiomark?

Modelos de IA geram respostas genéricas por padrão. Arquivos Idiomark dão à IA **perfis de personalidade duráveis e portáveis** que:

- ✅ Produzem respostas consistentes e reconhecíveis
- ✅ Capturam nuances sutis de personalidade (hedging, linguagem absolutista, dinâmicas sociais)
- ✅ Habilitam a portabilidade da personalidade entre diferentes sistemas de IA
- ✅ Permitem versionamento e experimentação sem quebrar a compatibilidade

---

## Início rápido

:::tip Primeira vez por aqui?
Comece com o [Guia de Início Rápido](quickstart.md) para criar o seu primeiro perfil de personalidade em menos de 5 minutos — sem experiência prévia necessária!
:::

### Instalação

```bash
# Install CLI
npm install -g @idiomark/cli

# Or use with a project
npm install @idiomark/core
```

### Uso básico

```bash
# 1. Extract a personality from text
idiomark extract --twitter --github -o my-personality.idiomark.json

# 2. View the personality profile
idiomark info my-personality.idiomark.json

# 3. Chat with the personality
idiomark chat my-personality.idiomark.json

# 4. Start an inference server
idiomark serve my-personality.idiomark.json -p 3000
```

---

## Documentação

| Documento                     | Descrição                             |
| ----------------------------- | ------------------------------------ |
| [Início Rápido](quickstart.md) | Comece a usar em 5 minutos           |
| [Especificação](spec.md)      | Especificação completa do formato de arquivo Idiomark |
| [Referência do CLI](cli.md)   | Documentação da interface de linha de comando |
| [Guia do SDK](sdk.md)         | Uso programático                     |
| [Adapters](adapters/index.md) | Construção de adapters de plataforma customizados |

---

## Estrutura do arquivo Idiomark

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

---

## Estratégia de versionamento: V1 Core + V2 Beta

:::info Modelo de desenvolvimento paralelo
O Idiomark segue o **desenvolvimento paralelo estilo Meta** — o core estável e os recursos experimentais rodam simultaneamente. Isso significa que você pode confiar nos recursos estáveis da V1 enquanto, opcionalmente, explora as capacidades de ponta da V2.
:::

| Versão       | Status        | Recursos                                                                             |
| ------------ | ------------- | ------------------------------------------------------------------------------------ |
| `1.x.x`      | **Estável**   | Dimensões de personalidade V1 Core (voice, patterns, domains, values, knowledge)     |
| `2.x.x-beta` | **Beta**      | V1 Core + dimensões experimentais (Big Five, marcadores linguísticos, padrões cognitivos) |
| `1.1.x`      | **Graduado**  | Recursos da V2 comprovados promovidos ao core                                        |

**Princípio-chave:** nunca quebrar a compatibilidade. Os recursos da V2 são **opcionais** e **compatíveis com versões anteriores**.

Veja o [Guia de Uso da V2](v2-usage.md) para a documentação completa dos recursos experimentais.

---

## Links

- **npm**: [@idiomark/cli](https://www.npmjs.com/package/@idiomark/cli)
- **GitHub**: [idiomark](https://github.com/idiomark/idiomarkengine)
- **Discord**: [Junte-se à comunidade](https://discord.gg/idiomark)

---

<div align="center">

**Construído com 🤍 por pessoas que acham que a IA deveria soar como você**

</div>
