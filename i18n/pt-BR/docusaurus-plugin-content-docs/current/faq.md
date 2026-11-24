# FAQ do Idiomark

Perguntas frequentes sobre o Idiomark.

---

## Sumário

1. [Perguntas gerais](#general-questions)
2. [Perguntas técnicas](#technical-questions)
3. [Privacidade e segurança](#privacy--security)
4. [Integração](#integration)
5. [Negócios](#business)
6. [Solução de problemas](#troubleshooting)

---

## Perguntas gerais {#general-questions}

### O que é o Idiomark?

O **Idiomark** é um padrão aberto para extrair, estruturar e padronizar personalidade humana e estilo de comunicação para aplicações de IA. Ele permite que sistemas de IA se comuniquem de forma que reflita a sua voz única.

Pense nele como:

- **OAuth** para autorização de personalidade
- **RSS** para feeds de personalidade
- **ActivityPub** para federação de personalidade

### Por que eu preciso do Idiomark?

A inferência de IA atual é comoditizada. Seja qual for a sua escolha — OpenRouter, Anthropic ou modelos open-source — todos geram respostas corporativas genéricas por padrão.

O Idiomark resolve o **problema da personalidade pós-inferência** ao:

1. **Preservar a sua voz** — mantém o seu estilo de comunicação nas interações com IA
2. **Consistência de marca** — garante que agentes de IA representem a sua marca corretamente
3. **Personalização em escala** — implante a sua personalidade em múltiplos serviços de IA simultaneamente
4. **Portabilidade** — mova a sua personalidade entre provedores sem retreinamento

```
Without Idiomark:      You + AI Model -> Generic Corporate Response
With Idiomark:         You + Idiomark + AI Model -> "You-like" Response
```

### O Idiomark é seguro?

Sim. O Idiomark foi projetado com princípios privacy-first:

- **Local-first** — o processamento de dados acontece na sua máquina
- **Sem armazenamento bruto** — dados brutos das plataformas não são armazenados permanentemente
- **Controle do usuário** — você é dono e controla o seu arquivo `.idiomark`
- **Transparente** — protocolo open source, auditável por qualquer pessoa
- **Direito à exclusão** — exclua o seu arquivo `.idiomark` a qualquer momento

### Para quem é o Idiomark?

- **Indivíduos** — preserve a sua voz pessoal nas interações com IA
- **Criadores de conteúdo** — mantenha a consistência de marca em conteúdo gerado por IA
- **Desenvolvedores** — adicione camadas de personalidade a aplicações de IA
- **Empresas** — implante uma voz de marca consistente no atendimento ao cliente
- **Pesquisadores** — estude padrões de personalidade e estilos de comunicação

### Qual é a diferença entre Idiomark e engenharia de prompts?

| Aspecto         | Engenharia de prompts | Idiomark                       |
| --------------- | ------------------- | -------------------------- |
| **Método**      | Instruções manuais  | Extração estruturada de dados |
| **Consistência** | Varia por modelo    | Independente de modelo     |
| **Acurácia**    | Subjetiva           | Métricas quantificáveis    |
| **Escalabilidade** | Manual por prompt | Um arquivo, muitos usos    |
| **Portabilidade** | Específica do provedor | Padrão universal        |

---

## Perguntas técnicas {#technical-questions}

### Como funciona a extração?

O processo de extração segue três etapas:

1. **Autenticação** — fluxo OAuth 2.0 nas plataformas autorizadas
2. **Coleta de dados** — busca de posts, comentários e reações recentes
3. **Análise** — processamento de NLP extrai:
   - Dimensões de voz (tom, formalidade, humor, sarcasmo)
   - Padrões de comunicação (comprimento de frases, uso de emojis)
   - Domínios de conhecimento (tópicos, áreas de especialidade)
   - Valores e crenças (sentimento sobre questões-chave)

```bash
# Single command extraction
idiomark extract --twitter --github --output me.idiomark
```

### Quais plataformas são suportadas?

| Plataforma  | Status  | Tipos de dados                |
| ----------- | ------- | ---------------------------- |
| Twitter     | Planejado | Tweets, respostas, curtidas |
| GitHub      | Planejado | Issues, PRs, comentários, repos |
| Reddit      | Planejado | Posts, comentários, upvotes |
| LinkedIn    | Roadmap | Posts, comentários           |
| Mastodon    | Roadmap | Posts, boosts                |
| YouTube     | Roadmap | Comentários, transcrições    |
| Discord     | Roadmap | Mensagens                    |
| Genérico/RSS | Planejado | Qualquer conteúdo baseado em feed |

Quer adicionar uma plataforma? Veja o [Guia de Adapters](./adapters-guide.md).

### Qual é o formato do arquivo .idiomark?

Um arquivo `.idiomark` é um documento JSON contendo dados de personalidade estruturados:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Your Name",
      "type": "human",
      "sources": ["twitter", "github"]
    }
  },
  "personality": {
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.87 },
      "formality": 0.3,
      "humor": 0.8,
      "sarcasm": 0.6
    },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ]
  }
}
```

Veja [format.md](./format.md) para a documentação completa do schema.

### Quantos dados são necessários para uma extração precisa?

| Mínimo        | Recomendado | Ótimo         |
| --------- | ----------- | ------------- |
| 500 palavras | 2.500 palavras | 10.000+ palavras |
| ~50 posts | ~250 posts  | ~1.000+ posts |
| 1 mês     | 6 meses     | 12+ meses     |

Menos dados significam scores de confiança mais baixos. O protocolo inclui métricas de confiança para todas as dimensões de personalidade.

### Posso editar o meu arquivo .idiomark?

Sim. Arquivos `.idiomark` são JSON legível por humanos. Você pode ajustar valores manualmente:

```json
{
  "personality": {
    "voice": {
      "humor": 0.9 // Adjusted from 0.7
    }
  }
}
```

Após editar, valide com:

```bash
idiomark validate my-file.idiomark
```

### Como o Idiomark lida com diferentes idiomas?

A especificação atual (v1.0.0) foi projetada principalmente para conteúdo em inglês. Suporte multilíngue está planejado para versões futuras.

Para conteúdo fora do inglês:

- A extração básica pode funcionar, mas a confiança será menor
- Considere editar manualmente o arquivo `.idiomark` após a extração
- Participe da discussão sobre suporte multilíngue no repositório

### Quais modelos de IA funcionam com o Idiomark?

O Idiomark é **independente de modelo** por design. Funciona com qualquer modelo de IA que aceite system prompts ou contexto:

| Modelo       | Método de integração | Testado |
| ------------ | ------------------ | ------- |
| GPT-4        | System prompt      | Sim     |
| GPT-3.5      | System prompt      | Sim     |
| Claude 3     | System prompt      | Sim     |
| Llama 2      | Prefixo de prompt  | Planejado |
| Mistral      | Prefixo de prompt  | Planejado |
| Modelos locais | Injeção de prompt | Sim     |

---

## Privacidade e segurança {#privacy--security}

### Para onde vão os meus dados?

**Para nenhum lugar que você não especificar.**

- A extração acontece **localmente**, na sua máquina
- O arquivo `.idiomark` é armazenado **localmente** por padrão
- Você escolhe onde usar o seu arquivo de personalidade
- Serviços em nuvem opcionais exigem opt-in explícito

### O OAuth é seguro?

Sim. O Idiomark usa OAuth 2.0 padrão da indústria com as seguintes medidas de segurança:

- **Escopos mínimos** — solicita apenas acesso de leitura a conteúdo público
- **Armazenamento de tokens** — tokens armazenados localmente, nunca enviados a terceiros
- **Revogáveis** — revogue o acesso a qualquer momento nas configurações da plataforma

| Plataforma | Escopos necessários              |
| -------- | ------------------------------- |
| Twitter  | `tweet.read`, `users.read`      |
| GitHub   | `read:org`, `read:user`, `repo` |
| Reddit   | `history`, `read`, `subscribe`  |

### Posso excluir o meu perfil?

Sim. Para remover completamente os seus dados do Idiomark:

1. Exclua o(s) seu(s) arquivo(s) `.idiomark`
2. Revogue os tokens OAuth nas configurações das plataformas
3. Limpe quaisquer dados em cache em `~/.idiomark/`

```bash
# Remove all Idiomark data
rm -rf ~/.idiomark/
rm my-profile.idiomark
```

### E as mensagens privadas?

O Idiomark **nunca acessa mensagens privadas**. Apenas conteúdo público/publicado é analisado:

- Tweets (públicos)
- Issues/PRs do GitHub (públicas)
- Posts/comentários do Reddit (públicos)
- Posts de blog (públicos)

Conversas privadas (DMs, repositórios privados) são excluídas.

### O meu arquivo .idiomark é criptografado?

Por padrão, os arquivos `.idiomark` são JSON simples, para legibilidade e portabilidade. Para aplicações sensíveis:

- Criptografe em repouso usando o método de sua preferência
- Use variáveis de ambiente para chaves de API
- Nunca faça commit de arquivos `.idiomark` em repositórios públicos

Versões futuras podem incluir suporte nativo a criptografia.

### Alguém mais pode usar o meu arquivo .idiomark?

O seu arquivo `.idiomark` representa a sua personalidade pública. Se compartilhado, outras pessoas poderiam gerar conteúdo com a sua voz.

**Boas práticas:**

- Trate arquivos `.idiomark` como perfis públicos de redes sociais
- Não inclua informações sensíveis nos metadados
- Considere marca d'água ou verificação de assinatura para uso comercial

---

## Integração {#integration}

### Como uso o Idiomark com modelos de IA?

#### Método do CLI

```bash
idiomark serve me.idiomark --port 3000

# In another terminal
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'
```

#### Método do SDK (JavaScript)

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient({
  apiKey: process.env.OPENAI_API_KEY,
});

const result = await client.generate({
  message: "Explain React to a beginner",
  personality: require("./me.idiomark"),
});

console.log(result.response);
```

#### Método do SDK (Python)

```python
from idiomark_sdk import IdiomarkClient
import json

client = IdiomarkClient(api_key="your-api-key")

with open('me.idiomark') as f:
    personality = json.load(f)

result = client.generate(
    message="Explain React to a beginner",
    personality=personality
)

print(result.response)
```

### O Idiomark fornece uma API?

Sim. A Inference API do Idiomark está disponível para uso em produção:

```bash
curl -X POST https://api.idiomark.org/v1/generate \
  -H "Authorization: Bearer $IDIOMARK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, world!",
    "personality_url": "https://cdn.example.com/me.idiomark"
  }'
```

Veja [sdk.md](./sdk.md) para a documentação completa da API.

### Posso usar o Idiomark com prompts existentes?

Sim. O Idiomark funciona como um **overlay de system prompt**:

```typescript
// Your existing prompt
const systemPrompt = "You are a helpful coding assistant.";

// Idiomark-enhanced
const idiomarkPrompt = generateIdiomarkPrompt(myIdiomarkFile);
const combinedPrompt = `${systemPrompt}\n\n${idiomarkPrompt}`;
```

A personalidade do Idiomark aumenta as suas instruções, em vez de substituí-las.

### Como integro o Idiomark na minha aplicação?

1. **CLI** — use o comando `idiomark serve` para desenvolvimento local
2. **SDK** — instale `@idiomark/sdk` (JavaScript) ou `idiomark-sdk` (Python)
3. **API** — use a Inference API hospedada para produção
4. **Customizado** — implemente o protocolo diretamente (veja [spec.md](spec.md))

### O Idiomark funciona com agentes?

Sim. O Idiomark é ideal para sistemas de agentes:

```typescript
// AutoGPT example
const agent = new AutoGPT({
  personality: loadIdiomarkFile("./brand-voice.idiomark"),
  // Agent will communicate in brand voice
});
```

### Posso combinar múltiplas personalidades?

Sim. Misture vários arquivos `.idiomark`:

```typescript
const blended = blendPersonalities(
  [loadIdiomarkFile("./primary.idiomark"), loadIdiomarkFile("./secondary.idiomark")],
  {
    weights: [0.7, 0.3], // 70% primary, 30% secondary
  },
);
```

---

## Negócios {#business}

### O Idiomark é gratuito?

O **protocolo** é gratuito e open source (licença MIT).

| Componente          | Preço                          |
| ------------------- | ----------------------------- |
| Ferramenta CLI      | Gratuito                      |
| Especificação do protocolo | Gratuita               |
| SDK                 | Gratuito                      |
| Inference API       | Freemium (free tier generoso) |
| Registry            | Freemium                      |
| Recursos enterprise | Pagos                         |

### Posso usar o Idiomark comercialmente?

Sim. O protocolo é licenciado sob MIT, o que permite uso comercial:

- Construa produtos sobre o Idiomark
- Revenda serviços movidos pelo Idiomark
- Crie extensões proprietárias
- Atribuição não é exigida (mas é apreciada)

### E o outro Idiomark?

Sim, sabemos do outro. Vamos dominar o nome.

Pesquise "Idiomark protocol" em 6 meses. Adivinha o que aparece primeiro?

### Qual é o modelo de negócio?

Seguindo o manual do "Red Hat + Docker":

1. **Protocolo aberto** — adoção pela comunidade, crescimento do ecossistema
2. **Infra proprietária** — serviços gerenciados que empresas pagarão para ter
3. **O padrão vira fosso** — vantagem de first mover na camada de personalidade

**Fontes de receita:**

- Extração gerenciada (GUI de um clique)
- Registry de personalidades (armazenamento criptografado)
- Inference API (revenue share)
- Dashboard de analytics (monitoramento de marca)
- Implantações enterprise (white-label)

### Posso contribuir?

Sim. Veja [contributing.md](./contributing.md) para as diretrizes.

Áreas que precisam de contribuição:

- Adapters de plataformas
- Suporte a idiomas
- Implementações de SDK
- Melhorias na documentação

---

## Solução de problemas {#troubleshooting}

### "idiomark: command not found"

**Causa:** o CLI não está instalado ou não está no PATH

**Soluções:**

```bash
# Reinstall globally
npm install -g @idiomark/cli

# Or use npx (no install needed)
npx @idiomark/cli extract --twitter

# Verify installation
which idiomark  # Unix/Linux/Mac
where idiomark  # Windows
```

### "Cannot find module '@idiomark/core'"

**Causa:** problema de vinculação de workspace no monorepo

**Soluções:**

```bash
# From project root
pnpm install

# Rebuild all packages
pnpm build

# Verify links
pnpm --filter @idiomark/cli exec idiomark --version
```

### "OAuth authorization failed"

**Causa:** token OAuth expirado ou revogado

**Soluções:**

```bash
# Clear cached tokens
rm -rf ~/.idiomark/tokens/

# Re-authenticate
idiomark extract --twitter --github
```

### "Validation failed: confidence out of range"

**Causa:** edição manual introduziu valores inválidos

**Soluções:**

- Todos os scores 0-1 devem estar entre 0.0 e 1.0
- Scores de confiança devem estar entre 0.0 e 1.0
- Execute `idiomark validate --strict` para erros detalhados

### "Rate limit exceeded"

**Causa:** limite de taxa da plataforma atingido

**Soluções:**

```bash
# Wait for rate limit to reset
# Twitter: 3 hours, GitHub: 1 hour, Reddit: 1 minute

# Reduce sample size
idiomark extract --twitter --sample-size 500

# Extract from fewer sources
idiomark extract --github  # instead of --twitter --github --reddit
```

### "Personality output doesn't match my voice"

**Causa:** dados insuficientes ou limitações da análise

**Soluções:**

```bash
# Increase sample size
idiomark extract --sample-size 5000

# Extract from more platforms
idiomark extract --twitter --github --reddit

# Manually adjust the .idiomark file
# Edit the personality.voice section and re-validate
```

### "Server won't start on port 3000"

**Causa:** porta já em uso

**Soluções:**

```bash
# Use different port
idiomark serve me.idiomark --port 3001

# Or kill existing process
lsof -ti:3000 | xargs kill -9  # Unix/Linux/Mac
netstat -ano | findstr :3000   # Windows
```

### Para obter mais ajuda

- Consulte as [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- Entre no Discord (em breve)
- Leia a [especificação completa](./spec.md)
- Revise a [Referência do CLI](./cli.md) e o [Guia do SDK](./sdk.md)

---

Ainda tem dúvidas? [Abra uma issue](https://github.com/idiomark/idiomarkengine/issues/new) ou inicie uma discussion.
