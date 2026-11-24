# Índice da documentação do V2 da Idiomark

**Versão**: 1.0.0 | **Última atualização**: 2026-02-11

---

## Visão geral

Este diretório contém a documentação completa das funcionalidades experimentais do V2 da Idiomark. O V2 introduz dimensões de personalidade baseadas em psicolinguística que rodam em paralelo com o V1 estável.

**Links rápidos**:

- [Guia de início rápido](../v2-usage.md) - Guia do V2 para usuários
- [Visão geral da estratégia](./v2-strategy.md) - Filosofia de desenvolvimento estilo Meta

---

## Documentação central do V2

### Para usuários

| Documento                      | Descrição            | Público              |
| ----------------------------- | ---------------------- | --------------------- |
| [V2_USAGE.md](../v2-usage.md) | Como usar as funcionalidades do V2 | Usuários finais, desenvolvedores |
| FAQ                           | Perguntas comuns sobre o V2    | Todos os usuários             |

### Para desenvolvedores

| Documento                             | Descrição             | Público                   |
| ------------------------------------ | ----------------------- | -------------------------- |
| [V2_MIGRATION.md](./V2_MIGRATION.md) | Guia de migração de API/SDK | Desenvolvedores integrando a Idiomark |
| [API.md](./api.md)                   | Referência completa da API  | Usuários da API                  |

---

## Documentação de engenharia

### Documentos estratégicos

| Documento                               | Descrição                                | Status      |
| -------------------------------------- | ------------------------------------------ | ----------- |
| [V2_STRATEGY.md](./v2-strategy.md)     | Filosofia de desenvolvimento paralelo estilo Meta | ✅ Completo |
| [V2_ROADMAP.md](./V2_ROADMAP.md)       | Cronograma de implementação e marcos     | ✅ Completo |
| [V2_GRADUATION.md](./V2_GRADUATION.md) | Critérios para graduar V2→V1              | ✅ Completo |

### Documentos de implementação

| Documento                                       | Descrição                             | Status      |
| ---------------------------------------------- | --------------------------------------- | ----------- |
| [V2_RESEARCH_MAP.md](./V2_RESEARCH_MAP.md)     | Fundamentação de pesquisa de cada dimensão | ✅ Completo |
| [V2_TESTING.md](./V2_TESTING.md)               | Estratégia de teste e validação         | ✅ Completo |
| [V2_PERFORMANCE.md](./V2_PERFORMANCE.md)       | Orçamentos de desempenho e benchmarks      | ✅ Completo |
| [V2_ERROR_HANDLING.md](./V2_ERROR_HANDLING.md) | Cenários de erro e fallbacks           | ✅ Completo |

---

## Dimensões de personalidade do V2

| Dimensão               | Fundamentação de pesquisa                    | Status | Graduação alvo |
| ----------------------- | -------------------------------------- | ------ | ----------------- |
| **Big Five (OCEAN)**    | Costa & McCrae (1992)                  | Beta   | 2026-05           |
| **Linguistic Markers**  | LIWC (Pennebaker 2015)                 | Beta   | 2026-06           |
| **Communication Style** | Norton (1983), pesquisa sobre perguntas | Beta   | 2026-07           |
| **Cognitive Patterns**  | Literatura sobre estilos cognitivos             | Beta   | 2026-08           |
| **Emotional Patterns**  | Pesquisa sobre inteligência emocional        | Beta   | 2026-09           |
| **Social Dynamics**     | Pesquisa em psicologia social             | Beta   | 2026-10           |

---

## Relações entre documentos

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 DOCUMENTATION MAP                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ STRATEGY LAYER                                                    │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │V2_STRATEGY   │───▶│V2_ROADMAP   │───▶│V2_GRADUATION│      │   │
│  │  │              │    │              │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                              │                                         │
│                              ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ IMPLEMENTATION LAYER                                              │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │RESEARCH_MAP  │───▶│TESTING       │───▶│PERFORMANCE   │      │   │
│  │  │              │    │              │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  │                                                                  │   │
│  │  ┌──────────────────────────────────────────────────────┐           │   │
│  │  │ERROR_HANDLING                                      │           │   │
│  │  └──────────────────────────────────────────────────────┘           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                              │                                         │
│                              ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ USAGE LAYER                                                      │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │V2_USAGE      │    │V2_MIGRATION │    │API Reference │      │   │
│  │  │(Users)       │    │(Developers)  │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Referência rápida

### Começando com o V2

**Para usuários**:

1. Leia o [V2_USAGE.md](../v2-usage.md)
2. Experimente a flag `--experimental` na CLI
3. Veja o [V2_STRATEGY.md](./v2-strategy.md) para a filosofia

**Para desenvolvedores**:

1. Leia o [V2_MIGRATION.md](./V2_MIGRATION.md)
2. Consulte o [API.md](./api.md) como referência
3. Revise o [V2_ERROR_HANDLING.md](./V2_ERROR_HANDLING.md) para boas práticas

**Para contribuidores**:

1. Comece pelo [V2_STRATEGY.md](./v2-strategy.md)
2. Revise o [V2_ROADMAP.md](./V2_ROADMAP.md) para o cronograma
3. Consulte o [V2_TESTING.md](./V2_TESTING.md) para validação

---

## Status da documentação

| Documento             | Última atualização | Status da revisão |
| -------------------- | ------------ | ------------- |
| V2_STRATEGY.md       | 2026-02-11   | ✅ Aprovado   |
| V2_ROADMAP.md        | 2026-02-11   | ✅ Aprovado   |
| V2_RESEARCH_MAP.md   | 2026-02-11   | ✅ Aprovado   |
| V2_TESTING.md        | 2026-02-11   | ✅ Aprovado   |
| V2_PERFORMANCE.md    | 2026-02-11   | ✅ Aprovado   |
| V2_MIGRATION.md      | 2026-02-11   | ✅ Aprovado   |
| V2_GRADUATION.md     | 2026-02-11   | ✅ Aprovado   |
| V2_ERROR_HANDLING.md | 2026-02-11   | ✅ Aprovado   |
| V2_INDEX.md          | 2026-02-11   | ✅ Aprovado   |

---

## Contribuindo com a documentação do V2

Ao atualizar a documentação do V2:

1. **Mantenha as docs em sincronia** - se atualizar a implementação, atualize todos os docs relacionados
2. **Controle de versão** - adicione número de versão e data a cada documento
3. **Referências cruzadas** - crie links entre documentos relacionados
4. **Exemplos** - inclua exemplos de código para todas as mudanças de API
5. **Ciclo de revisão** - as docs são revisadas a cada duas semanas durante o desenvolvimento do V2

---

## Contato

- **Problemas de documentação**: [GitHub Issues](https://github.com/idiomark/issues)
- **PRs de documentação**: [GitHub PRs](https://github.com/idiomark/pulls)
- **Dúvidas**: [Discord](https://discord.gg/idiomark)

---

**Mantenedor do índice**: Equipe de Documentação da Idiomark
**Última atualização**: 2026-02-11
**Próxima revisão**: 2026-03-11
