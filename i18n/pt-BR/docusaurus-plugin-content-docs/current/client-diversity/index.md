---
sidebar_position: 1
title: Diversidade de Clientes
description: Construa clientes Idiomark em qualquer linguagem de programação
---

# Diversidade de Clientes

O Idiomark foi projetado para adoção multilíngue e multi-implementação. Esta seção cobre tudo o que você precisa para construir clientes compatíveis em qualquer linguagem de programação.

## Por que diversidade de clientes?

A diversidade de clientes é crítica para um ecossistema de protocolo saudável:

- **Descentralização**: Múltiplas implementações independentes evitam pontos únicos de falha
- **Resiliência**: Bugs em um cliente não afetam todos os usuários
- **Inovação**: Equipes diferentes podem experimentar abordagens diferentes
- **Confiança**: Usuários podem escolher clientes que correspondam aos seus valores e requisitos

## Início rápido

### 1. Obtenha o schema

As definições autoritativas de JSON Schema estão no diretório `spec/`:

```
spec/
├── v1/
│   └── idiomark.schema.json      # Stable V1 schema
├── v2/
│   └── idiomark-v2.schema.json   # Experimental V2 schema
└── README.md
```

### 2. Valide um arquivo

```javascript
import Ajv from 'ajv';
import schema from './spec/v1/idiomark.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

if (validate(idiomarkFile)) {
  console.log('Valid Idiomark file');
} else {
  console.log('Errors:', validate.errors);
}
```

### 3. Execute os testes de conformidade

```bash
cd conformance/runners/typescript
pnpm install
pnpm test
```

## Seções da documentação

### [Especificação do Protocolo](/format)

Documentação detalhada campo a campo do formato de arquivo Idiomark, incluindo:
- Definições de tipos
- Campos obrigatórios vs. opcionais
- Regras de validação
- Exemplos em várias linguagens

### Testes de conformidade

Como validar sua implementação contra a suíte oficial de testes:
- Formato dos vetores de teste
- Executando a suíte de conformidade
- Criando seu próprio test runner

### Programa de certificação

Tenha sua implementação oficialmente certificada:
- Níveis de certificação (Bronze, Prata, Ouro)
- Processo de submissão
- Registro de clientes certificados

### Guia de implementação

Guia passo a passo para construir um cliente Idiomark:
- Exemplos específicos por linguagem
- Boas práticas
- Armadilhas comuns

## Clientes certificados atualmente

| Implementação | Linguagem | Nível | Repositório |
|---------------|----------|-------|------------|
| @idiomark/core | TypeScript | Oficial | [GitHub](https://github.com/idiomark/idiomarkengine) |

O registro completo de implementações certificadas chega em breve.

## Comece agora

1. Leia a [Especificação](/format)
2. Siga o Guia de Implementação
3. Execute a Suíte de Conformidade
4. Seja Certificado
