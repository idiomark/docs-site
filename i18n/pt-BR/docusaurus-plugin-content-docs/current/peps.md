# PEPs - Protocolos de extensão do Idiomark

PEPs são protocolos de extensão que ampliam o núcleo do Idiomark para casos de uso específicos.

## O que é um PEP?

Um PEP (Idiomark Enhancement Proposal) é um módulo especializado que:
- Estende o Idiomark para um domínio ou caso de uso específico
- Tem seu próprio servidor de API (para isolamento)
- Usa o pacote central `@idiomark/core`
- Pode ser ativado/desativado de forma independente

## PEPs atuais

| PEP | Porta | Propósito | Status |
|-----|------|---------|--------|
| **Idiomark-Fun** | 3002 | Roasts de personalidade de redes sociais | ✅ No ar |
| **IdiomarkD** | 4000 | Análise de código para desenvolvedores | ✅ No ar |

## Idiomark-Fun

**Propósito:** Gerar roasts divertidos de personalidade a partir de dados de redes sociais.

**Acesso:**
- Web: [http://localhost:3000/playground/idiomark-fun](http://localhost:3000/playground/idiomark-fun)
- API: `http://localhost:3002`

**Exemplo:**

```bash
curl -X POST http://localhost:3002/api/v1/roast \
  -H "Content-Type: application/json" \
  -d '{
    "handle": "@username",
    "platform": "twitter"
  }'
```

**Documentação:** [Whitepaper do Idiomark-Fun](/whitepaper/idiomark-fun-v0)

## IdiomarkD

**Propósito:** Analisar padrões comportamentais de desenvolvedores a partir de amostras de código.

**Acesso:**
- Web: [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)
- API: `http://localhost:4000`

**Exemplo:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a, b) { return a + b }"
      }
    ]
  }'
```

**Documentação:** [Documentação do IdiomarkD](/idiomarkd)

## Arquitetura

```
┌─────────────────────────────────────────────────────────────────┐
│                        Ecossistema Idiomark                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐                                            │
│  │     Web UI      │  ← Frontend Next.js (localhost:3000)       │
│  │  /playground    │                                            │
│  │  /playground/   │                                            │
│  │    idiomark-fun      │                                            │
│  │  /playground/   │                                            │
│  │    idiomarkd         │                                            │
│  └────────┬────────┘                                            │
│           │                                                     │
│           ├──────────────────┬──────────────────┐               │
│           ▼                  ▼                  ▼               │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐    │
│  │    API principal │ │   API Idiomark-Fun   │ │    API IdiomarkD     │    │
│  │    :3000        │ │    :3002        │ │    :4000        │    │
│  │                 │ │                 │ │                 │    │
│  │ - Auth          │ │ - Roasts        │ │ - Code Analysis │    │
│  │ - Extraction    │ │ - Personality   │ │ - Behavioral    │    │
│  │ - Storage       │ │   Profiles      │ │   Patterns      │    │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                      @idiomark/core                               ││
│  │  - Type definitions                                         ││
│  │  - Validation schemas                                       ││
│  │  - Analysis engines                                         ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## Por que servidores separados?

| Aspecto | Benefício do isolamento |
|--------|-------------------|
| **Isolamento de falhas** | Uma falha no PEP não afeta a API principal |
| **Limites de taxa** | Limites de APIs externas ficam isolados |
| **Carga de trabalho** | Tarefas pesadas de CPU não bloqueiam a API principal |
| **Rollback** | É possível desativar um PEP sem afetar os usuários |
| **Escalonamento** | Escalar PEPs de forma independente |

## Executando todos os PEPs

```bash
# Terminal 1: app web principal
cd web && pnpm dev

# Terminal 2: API principal (opcional se usar apenas o app web)
cd packages/api && pnpm dev

# Terminal 3: Idiomark-Fun
cd packages/api && pnpm dev  # ou servidor dedicado do Idiomark-Fun

# Terminal 4: IdiomarkD
cd packages/idiomarkd-api && pnpm dev
```

## Criando um novo PEP

1. Crie o pacote em `packages/your-pep/`
2. Adicione ao workspace no `package.json` da raiz
3. Use `@idiomark/core` para funcionalidades compartilhadas
4. Crie o servidor de API com Hono
5. Adicione a página de frontend em `web/app/playground/your-pep/`
6. Adicione o link de navegação em `web/components/navigation.tsx`
7. Documente em `docs-site/docs/`

## Especificação de PEP

Todos os PEPs devem:

1. **Usar o framework Hono** para consistência
2. **Incluir endpoint `/health`** para monitoramento
3. **Implementar rate limiting** para proteção
4. **Suportar CORS** para acesso web
5. **Retornar erros em JSON** com `{ error: string, statusCode: number }`
6. **Usar versionamento semântico** nas respostas da API

Exemplo de servidor PEP:

```typescript
import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(cors())

app.get('/health', (c) => c.json({ status: 'ok', service: 'my-pep' }))

app.post('/api/v1/process', async (c) => {
  try {
    const data = await c.req.json()
    // Processa os dados
    return c.json({ result: '...' })
  } catch (error) {
    return c.json({ error: error.message, statusCode: 500 }, 500)
  }
})

export { app }
```

## Relacionados

- [Catálogo de serviços](service-catalog.md)
- [Referência da API](api-reference.md)
- [Padrões de engenharia](engineering/standards.md)
