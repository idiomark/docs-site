# Idiomark v0: A Jornada Gênese

**Status**: Histórico | **Versão**: 0.x.0 | **Data**: Fevereiro de 2026

*Este documento registra as origens experimentais do Idiomark. Para a especificação estável atual, veja a [v1.0](/whitepaper/v1). Para a visão futura, veja a [v2.0](/whitepaper/v2).*

---

## Resumo

Todo protocolo tem uma história de origem. O Idiomark v0 documenta a jornada de uma pergunta simples — *"Poderíamos capturar como um humano se comunica, armazenar isso em um arquivo e fazer uma IA soar como ele?"* — até o Idiomark estável que existe hoje.

Este whitepaper preserva o pensamento experimental, as abordagens fracassadas e as decisões de design que moldaram o Idiomark. Ele existe não como uma especificação a ser implementada, mas como contexto para entender por que o Idiomark é projetado do jeito que é.

---

## Índice

1. [A Pergunta Original](#1-the-original-question)
2. [Fase de Prova de Conceito](#2-proof-of-concept-phase)
3. [Experimentos Iniciais](#3-early-experiments)
4. [Evolução da Filosofia de Design](#4-design-philosophy-evolution)
5. [O Que Aprendemos](#5-what-we-learned)
6. [O Protótipo v0.1](#6-the-v01-prototype)
7. [Da v0 à v1](#7-from-v0-to-v1)

---

## 1. A Pergunta Original {#1-the-original-question}

### 1.1 A Faísca

**Data**: Início de 2025
**Contexto**: Observar assistentes de IA gerando respostas cada vez mais genéricas

A pergunta surgiu de uma observação simples:

> *"Por que toda IA soa como o mesmo estagiário corporativo?"*

- Mesma diplomacia evasiva
- Mesma estrutura genérica
- Mesma recusa em tomar posições
- Mesmo tom plano e mecânico

### 1.2 A Descoberta da Lacuna

Enquanto as **capacidades de IA** explodiam (melhor raciocínio, mais conhecimento, respostas mais rápidas, código mais forte), a **personalidade da IA** estava estagnada:

- Uma voz genérica
- Nenhuma adaptação ao usuário
- Nenhuma consistência entre sessões
- Nenhuma forma de injetar o "você"

### 1.3 A Pergunta Que Começou Tudo

> **"Poderíamos capturar como um humano se comunica, armazenar isso em um arquivo e fazer uma IA soar como ele?"**

Essa pergunta simples gerou meses de experimentação, protótipos fracassados, designs sem saída e, eventualmente: o Idiomark.

---

## 2. Fase de Prova de Conceito {#2-proof-of-concept-phase}

### 2.1 Hipótese Inicial

> Se extrairmos texto suficiente da pegada digital pública de uma pessoa, podemos gerar um system prompt que faz uma IA soar como ela.

**Suposições**:
- Conteúdo público contém sinal de personalidade
- Modelos de IA podem ser instruídos com características de personalidade
- O formato de arquivo JSON é suficiente para armazenamento
- Engenharia manual de prompts é viável

### 2.2 Primeiros Experimentos

**Experimento 1: Analisador de Commits do GitHub**
- **Entrada**: 500 mensagens de commit
- **Processo**: Engenharia manual de prompts
- **Resultado**: Detectou sarcasmo, mas de forma inconsistente
- **Veredito**: O sinal existe, a extração precisa de automação

**Experimento 2: Classificador de Tom do Twitter**
- **Entrada**: 1000 tweets
- **Processo**: Análise de sentimento + correspondência de padrões
- **Resultado**: 70% de precisão entre casual vs formal
- **Veredito**: Viável, mas com features simples demais

**Experimento 3: Injeção de System Prompt**
- **Entrada**: Perfil de personalidade elaborado manualmente
- **Processo**: Injeção no system prompt do GPT-4
- **Resultado**: Diferença notável de personalidade
- **Veredito**: Conceito central validado

### 2.3 Conclusão da Prova de Conceito

Depois de 3 meses de experimentos:

**Validado**:
- Dados públicos contêm sinal de personalidade
- Modelos de IA respondem a prompts de personalidade
- O formato de arquivo JSON funciona para armazenamento

**Insuficiente**:
- Sem formato padrão
- Sem automação de extração
- Sem camada de validação
- Sem compatibilidade entre plataformas

**Próximo passo**: Construir o protótipo v0.1.

---

## 3. Experimentos Iniciais {#3-early-experiments}

### 3.1 Abordagens de Extração de Features

**Abordagem A: Bag-of-Words** — Simples demais, perdeu nuances

**Abordagem B: Pipeline de NLP** — Melhor, mas lento (30s+ por extração)

**Abordagem C: Análise por LLM** (Adotada) — Rápida, precisa, extensível

### 3.2 Evolução do Formato

**Formato v0-alpha**: JSON plano (sem rastreamento de versão, sem metadados)

**Formato v0-beta**: Estruturado, mas rígido (difícil de estender)

**Formato v0.1**: Dimensões aninhadas (adotado)
- Separação clara (voz vs padrões)
- Estrutura extensível
- Dados estatísticos preservados

---

## 4. Evolução da Filosofia de Design {#4-design-philosophy-evolution}

### 4.1 Princípios Fundamentais Que Emergiram

1. **Agnóstico de Modelo** — Funciona com qualquer provedor de IA
2. **Universal de Plataforma** — Extrai de qualquer plataforma com conteúdo público
3. **Privacidade Primeiro** — Dados brutos nunca saem do controle do usuário
4. **Extensível** — Novas dimensões são adicionadas sem quebrar a compatibilidade
5. **Legível por Humanos** — Formato JSON; depurável e inspecionável

### 4.2 Refinamentos dos Princípios

| Erro | Correção |
|---------|------------|
| Minimalista demais → sinais perdidos | Adicionar a dimensão "domains" |
| Prompts específicos de modelo | Abstrair para um formato agnóstico de provedor |
| Sem validação → arquivos quebrados | Adicionar schema JSON e camada de validação |

---

## 5. O Que Aprendemos {#5-what-we-learned}

### 5.1 Lições Técnicas

| Lição | Fonte | Impacto na v1.0 |
|--------|--------|----------------|
| Formatos binários perdem nuances | Experimento binário | Usar escalas contínuas (0.0-1.0) |
| Templates não escalam | Experimento de templates | Gerar prompts, não pré-escrever |
| Uma única dimensão é insuficiente | Experimento de dimensão única | Mínimo de cinco dimensões centrais |
| Confiança importa | v0.1 sem confidence | Adicionar confidence a todas as métricas |

### 5.2 Lições de Design

| Lição | Fonte | Impacto na v1.0 |
|--------|--------|----------------|
| Privacidade primeiro | Reação negativa ao aprendizado em tempo real | Sem armazenamento de dados sem consentimento |
| Controle do usuário | Feedback de testadores | Arquivos exportáveis e editáveis |
| Independência de plataforma | Limitação de só-GitHub | Framework de adaptadores desde a v1.0 |
| Validação previne quebras | Relatórios de arquivos quebrados | Schema + camada de validação |

### 5.3 Lições de Filosofia

**Ensinamento da v0**:
> *"Comece com perguntas, não com respostas."*

Experimentos devem preceder a especificação. Prova de conceito antes da padronização.

**Manifestação na v1.0**:
> *"Estabilidade viabiliza inovação."*

Um núcleo estável permite extensões experimentais sem quebrar usuários existentes.

---

## 6. O Protótipo v0.1 {#6-the-v01-prototype}

### 6.1 O Que a v0.1 Fazia

**Lançamento**: Abril de 2025
**Usuários**: ~50 testadores beta

**Capacidades**:
- Extração apenas do GitHub (adaptador único)
- Geração de system prompt (sem integração direta com IA)
- Validação manual

**Limitações**:
- Plataforma única
- Sem integração direta com IA
- Sem métricas de confidence
- Sem análise de domains/values

### 6.2 Formato de Arquivo da v0.1

```json
{
  "version": "0.1.0",
  "extracted_at": "2025-04-15T00:00:00Z",
  "source": "github",
  "username": "developer",
  "personality": {
    "tone_primary": "casual",
    "tone_secondary": "humorous",
    "formality_score": 0.3,
    "patterns": {
      "avg_sentence_length": 12.4
    }
  }
}
```

Este formato informou o design da v1.0, mas não é compatível com as ferramentas Idiomark atuais.

---

## 7. Da v0 à v1 {#7-from-v0-to-v1}

### 7.1 O Que Mudou

| Área | v0.1 | v1.0 |
|------|------|------|
| **Versão do arquivo** | `version: "0.1.0"` | `idiomark: "1.0.0"` |
| **Metadados** | Inline | Objeto `metadata` aninhado |
| **Voz** | String `tone_primary` | `tone: { primary, confidence }` |
| **Padrões** | Média única | Média + desvio padrão |
| **Domains** | Ausente | Array com confidence |
| **Values** | Ausente | Array com sentiment |
| **Knowledge** | Ausente | Termos frequentes, menções, tópicos |

### 7.2 O Lançamento da v1.0

Depois que o protótipo v0.1 validou o conceito central, a equipe passou vários meses:

1. **Expandindo adaptadores** — De 1 para mais de 60 plataformas
2. **Refinando dimensões** — Adicionando domains, values, knowledge
3. **Construindo tooling** — CLI, SDK, interface web
4. **Escrevendo documentação** — Documentação multi-idioma

O resultado: Idiomark v1.0, o protocolo estável que sustenta o ecossistema hoje.

---

## Conclusão

O Idiomark v0 representa o **período gênese experimental** — a jornada de uma pergunta simples até um protocolo funcional:

1. **v0-alpha**: Pergunta → Hipótese inicial
2. **v0-beta**: Experimentos fracassados → Abordagens redesenhadas
3. **v0.1**: Protótipo funcional → Validação no mundo real
4. **v1.0**: Especificação estável → Pronto para produção

A jornada de *"Por que toda IA soa igual?"* até um protocolo de personalidade padronizado não foi reta — mas cada beco sem saída, experimento fracassado e redesign nos ensinou algo.

**A v0 é onde as ideias foram se provar.**

Para a especificação estável atual, veja o [Idiomark v1.0](/whitepaper/v1).

---

**Copyright © 2026 Idiomark Contributors**

**Licença**: MIT
