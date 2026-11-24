---
title: Extensões do Idiomark
sidebar_label: Visão Geral das Extensões
description: Guias do usuário para as extensões implementadas do Idiomark
---

# Extensões do Idiomark

Extensões são aprimoramentos do Idiomark **implementados** que estendem o protocolo central para casos de uso específicos. Cada extensão tem seu próprio guia de usuário, referência de API e exemplos.

:::info PEP vs. Extensão

- **PEP** = o documento de governança que propôs a extensão (veja [PEPs](/whitepaper/peps))
- **Extensão** = o recurso implementado que você realmente usa (esta seção)

:::

## Extensões disponíveis

| Extensão | PEP | Status | Descrição |
|-----------|-----|--------|-------------|
| [**Idiomark-Fun**](/extensions/idiomark-fun) | [PEP-0](/whitepaper/peps/pep-0000) | ✅ Final | Ferramenta viral de criação de perfis de personalidade para GitHub/Twitter |
| [**IdiomarkD**](/idiomarkd) | [PEP-1](/whitepaper/peps/pep-0001) | ✅ Ativa | Análise comportamental de desenvolvedores a partir de amostras de código |
| **IdiomarkH** | [PEP-2](/whitepaper/peps/pep-0002) | 📝 Rascunho | Extensão de saúde (comunicação com pacientes) |
| **IdiomarkA** | [PEP-3](/whitepaper/peps/pep-0003) | 📝 Rascunho | Extensão de analytics (rastreamento temporal) |

## Usando extensões

As extensões são modulares e podem ser combinadas em um único perfil Idiomark:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* campos centrais do Idiomark */
  },
  "extensions": {
    "idiomarkd": {
      /* padrões comportamentais de desenvolvedor */
    },
    "idiomarka": {
      /* metadados de analytics */
    }
  }
}
```

### Degradação graciosa

Ferramentas que não suportam uma extensão específica devem:
1. Analisar os campos centrais do Idiomark normalmente
2. Ignorar campos de extensão desconhecidos
3. Funcionar sem os dados da extensão

## Ciclo de vida de extensões

| Fase | Status | Localização |
|-------|--------|----------|
| Ideia | PEP em rascunho | `whitepaper/peps/pep-XXXX.md` |
| Aprovada | PEP final | `whitepaper/peps/pep-XXXX.md` |
| Implementada | Ativa | `extensions/{name}/` ou `docs/{name}/` |
| Descontinuada | Retirada | Marcada no índice de PEPs |

## Criando uma extensão

1. **Proponha** - Crie uma PEP em `whitepaper/peps/`
2. **Construa** - Implemente a extensão em `packages/`
3. **Documente** - Adicione o guia do usuário em `extensions/{name}/` ou `docs/{name}/`
4. **Publique** - Atualize a sidebar e faça o lançamento

## Relacionados

- [Visão geral das PEPs](/whitepaper/peps) - Governança e especificações
- [Catálogo de Serviços](/service-catalog) - Como executar os serviços
- [Referência da API](/api-reference) - Documentação da API central
