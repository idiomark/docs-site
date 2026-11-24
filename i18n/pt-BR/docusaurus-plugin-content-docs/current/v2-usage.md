# Guia de uso da V2 <VersionBadge status="beta" version="2.0" />

## O que é a V2?

O Idiomark V2 adiciona **dimensões de personalidade experimentais** baseadas em pesquisa psicolinguística, executando em paralelo com a V1 estável.

### Princípio-chave: desenvolvimento meta-style

```
Núcleo V1 (Estável) ←→ Compatibilidade garantida, chato mas confiável
                        ↓
V2 Beta (Experimental) ←→ Baseado em pesquisa, orientado a dados, pode ser promovido à V1
```

**Os campos da V2 são opcionais** - os arquivos Idiomark existentes funcionam sem alterações. Novos arquivos podem incluir dados V2 para uma personalidade enriquecida.

---

## Dimensões de personalidade da V2

### 1. Modelo Big Five (OCEAN)

O modelo de personalidade com maior validação científica:

```typescript
big_five?: {
  openness: number           // 0-1: curiosidade, criatividade, aventura
  conscientiousness: number  // 0-1: disciplina, organização
  extraversion: number        // 0-1: energia social
  agreeableness: number       // 0-1: empatia, cooperação
  neuroticism: number        // 0-1: estabilidade emocional (baixo=estável)
}
```

**Por que importa:**

- Mais preditivo de comportamento do que rótulos simples de "tom"
- Padrão na pesquisa em psicologia
- Cobre dimensões que a V1 não vê (curiosidade intelectual, confiabilidade)

**Exemplos de prompts:**

> **Abertura alta**: "Ângulo interessante! Deixe-me explorar isso..."
> **Abertura baixa**: "Aqui está a abordagem padrão que funciona."
> **Conscienciosidade alta**: "Deixe-me estruturar isso direito: primeiro X, depois Y."
> **Conscienciosidade baixa**: "Tanto faz, vamos resolver isso de algum jeito."

### 2. Marcadores linguísticos

Padrões sutis de linguagem da pesquisa psicolinguística:

```typescript
linguistic_markers?: {
  pronouns?: {
    first_person_singular: number   // uso de "eu" - foco em si
    first_person_plural: number     // uso de "nós" - identidade de grupo
    second_person: number           // uso de "você" - foco na audiência
  },
  hedging?: {
    frequency: 'low' | 'medium' | 'high',
    common_hedges: ["maybe", "perhaps", "might be", "sort of"]
  },
  absolutist_language?: {
    frequency: number,
    common_absolutes: ["always", "never", "every", "impossible"]
  }
}
```

**Por que importa:**

- O uso de pronomes revela o foco social (si mesmo vs. grupo vs. audiência)
- O hedging indica níveis de confiança/certeza
- A linguagem absolutista revela o estilo de tomada de decisão

**Exemplos de prompts:**

> **Hedging alto**: "Eu talvez sugeriria que pudéssemos talvez considerar..."
> **Hedging baixo**: "Aqui está o que devemos fazer."
> **Absolutista alto**: "Essa abordagem está sempre errada."
> **Absolutista baixo**: "Isso muitas vezes não funciona bem."

### 3. Estilo de comunicação

```typescript
communication_style?: {
  question_frequency: number        // 0-1: com que frequência faz perguntas
  self_disclosure: number          // 0-1: quanta informação pessoal compartilha
  task_vs_social: number          // -1 a 1: focado em tarefa vs. focado no social
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant' | 'collaborative'
  explanation_style: 'terse' | 'concise' | 'balanced' | 'detailed'
}
```

**Por que importa:**

- Revela preferências de interação que o "tom" da V1 não captura
- Afeta como a IA lida com discordâncias e explicações

**Exemplos de prompts:**

> **Frequência de perguntas alta**: Faz perguntas de esclarecimento, engaja em idas e vindas
> **Frequência de perguntas baixa**: Faz afirmações, poucas perguntas
> **Conflito diplomático**: "Entendo o seu ponto, porém você já considerou..."
> **Conflito direto**: "Isso não vai funcionar porque..."

### 4. Padrões cognitivos

```typescript
cognitive_patterns?: {
  thinking_style: 'analytical' | 'intuitive' | 'creative' | 'pragmatic'
  decision_making: 'quick' | 'deliberate' | 'collaborative' | 'data_driven'
  information_processing: 'detailed' | 'big_picture' | 'synthesizing'
  learning_preference: 'theoretical' | 'hands_on' | 'observational'
}
```

**Por que importa:**

- COMO alguém pensa importa tanto quanto O QUE pensa
- Afeta o estilo de explicação e a abordagem de resolução de problemas

**Exemplos de prompts:**

> **Analítico**: "Deixe-me decompor isso em componentes e analisar cada um."
> **Intuitivo**: "O meu instinto diz que essa abordagem parece certa."
> **Visão macro**: "A estratégia geral importa mais do que os detalhes."
> **Detalhista**: "Deixe-me examinar cada aspecto com cuidado."

### 5. Padrões emocionais

```typescript
emotional_patterns?: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic' | 'pessimistic'
  expressiveness: number              // 0-1: quão livremente mostra emoções
  emotional_contagion: number        // 0-1: absorve as emoções dos outros
  emotion_word_diversity: 'low' | 'medium' | 'high'
}
```

**Por que importa:**

- "Entusiasmo" sozinho é rudimentar demais
- A amplitude emocional torna as respostas mais humanas
- O tom de base afeta a cor geral da resposta

**Exemplos de prompts:**

> **Base otimista**: Geralmente positivo, procura oportunidades
> **Base realista**: Otimismo/pessimismo equilibrados, reconhece restrições
> **Expressividade alta**: Usa linguagem emocional, demonstra sentimentos
> **Expressividade baixa**: Mais reservado, menos linguagem emocional

### 6. Dinâmicas sociais

```typescript
social_dynamics?: {
  leadership_style: 'directive' | 'collaborative' | 'supportive' | 'situational'
  status_orientation: number           // 0-1: quanto a hierarquia importa
  humor_targets?: {
    self_deprecating: boolean
    targets_others: boolean
    targets_situations: boolean
    taboo_topics: string[]
  }
}
```

**Por que importa:**

- Revela como a pessoa navega em grupos/hierarquias
- Os alvos do humor são muito específicos da personalidade

**Exemplos de prompts:**

> **Liderança diretiva**: "Aqui está o que precisamos fazer."
> **Liderança colaborativa**: "Quais são as suas opiniões sobre essa abordagem?"
> **Orientação de status alta**: Usa linguagem formal, faz referência a autoridades
> **Humor autodepreciativo**: Faz de si a piada, cria rapport

---

## Extração com V2

### Via CLI

```bash
# Extrai com as dimensões V2 (experimental)
idiomark extract --twitter --output me.idiomark.json --experimental

# Vê quais campos V2 foram extraídos
idiomark info me.idiomark.json
```

### Programaticamente

```typescript
import { PersonalityAnalyzer, analyzeText } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  enableV2: true, // Habilita as dimensões experimentais
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const result = await analyzer.analyze(textSamples);

// result.personality incluirá os campos V2 se habilitado
console.log(result.personality.big_five); // Dados V2
console.log(result.personality.voice); // Dados V1 (sempre presentes)
```

---

## Consumo com V2

### Construção de prompts ciente da V2

```typescript
import { buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

// Usa V2 automaticamente se disponível, com fallback para V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage);

// Se idiomarkFile.personality_v2 existir:
// → Usa o prompt V2 aprimorado com todas as dimensões experimentais
// Se apenas idiomarkFile.personality existir:
// → Usa o prompt V1 (compatível com versões anteriores)
```

### Seções do prompt de personalidade V2

Quando há dados V2, o system prompt inclui:

```markdown
## Big Five Personality Traits (OCEAN)

**Openness:** high (75%) - curiosity/adventure
**Conscientiousness:** moderate (50%) - organization/discipline
...

## Linguistic Markers

**Pronoun Usage:**

- First person singular ("I"): 65%
- First person plural ("we"): 12%
  ...

## Communication Style

**Question Frequency:** high
**Self-Disclosure:** moderate
**Conflict Approach:** diplomatic
...
```

---

## Caminho de migração

### Fase 1: agora (paralela)

- ✅ Dados V2 opcionais nos arquivos Idiomark
- ✅ V1 e V2 coexistem
- ✅ Detecção automática nos consumidores

### Fase 2: coleta de dados

- 📊 Rastrear quais dimensões V2 são usadas
- 📊 Medir a satisfação dos usuários
- 📊 Monitorar a qualidade das saídas dos LLMs

### Fase 3: graduação

Dimensões que se provarem valiosas migram para o núcleo da V1:

| Dimensão V2        | Métrica de sucesso                         | Critério de graduação       |
| ------------------- | -------------------------------------- | ------------------------- |
| Big Five            | >80% de feedback positivo                 | Tornar padrão na V1.1.0   |
| Marcadores linguísticos  | Correlação clara com a percepção do usuário | Adicionar à voz da V1           |
| Estilo de comunicação | >10k de uso                             | Incorporar ao núcleo            |
| Padrões cognitivos  | Alta taxa de requisições                      | Promover de experimental |

### Fase 4: lançamento da V1.1.0

Os recursos V2 que se graduarem passam a fazer parte da V1 estável:

```json
{
  "idiomark": "1.1.0",
  "personality": {
    // Núcleo V1 + recursos V2 graduados
    "voice": {
      /* original */
    },
    "big_five": {
      /* era V2, agora V1 */
    },
    "linguistic_markers": {
      /* era V2, agora V1 */
    }
  }
}
```

---

## Exemplos

### Arquivo Idiomark V2 completo

```json
{
  "idiomark": "2.0.0-beta",
  "id": "idiomark_v2_example",
  "personality": {
    // Núcleo V1 (sempre presente)
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.85 },
      "formality": 0.3,
      "humor": 0.7
    },
    "patterns": {
      "sentence_length": { "mean": 14.2, "stddev": 4.5 },
      "emoji_usage": { "frequency": "high", "top_emojis": ["🚀", "💻", "🔥"] }
    },
    "domains": [{ "name": "software_development", "confidence": 0.9 }],
    "values": [
      { "name": "open_source", "sentiment": "positive", "confidence": 0.95 }
    ],
    "knowledge": {
      "frequent_terms": ["component", "hook", "state", "interface"],
      "topics": { "primary": ["web_development", "react"] }
    },

    // V2 experimental (opcional)
    "big_five": {
      "openness": 0.82,
      "conscientiousness": 0.71,
      "extraversion": 0.58,
      "agreeableness": 0.64,
      "neuroticism": 0.35,
      "confidence": 0.87
    },

    "linguistic_markers": {
      "hedging": {
        "frequency": "medium",
        "common_hedges": ["maybe", "kind of", "I think"]
      },
      "absolutist_language": {
        "frequency": 0.15,
        "common_absolutes": ["always", "never"]
      }
    },

    "communication_style": {
      "question_frequency": 0.72,
      "self_disclosure": 0.45,
      "conflict_approach": "diplomatic",
      "explanation_style": "detailed"
    },

    "cognitive_patterns": {
      "thinking_style": "analytical",
      "decision_making": "data_driven",
      "information_processing": "detailed",
      "learning_preference": "hands_on"
    },

    "emotional_patterns": {
      "baseline_tone": "optimistic",
      "expressiveness": 0.68,
      "emotional_contagion": 0.72
    },

    "social_dynamics": {
      "leadership_style": "collaborative",
      "status_orientation": 0.32,
      "humor_targets": {
        "self_deprecating": true,
        "targets_others": false
      }
    }
  }
}
```

---

## Uso via CLI

```bash
# Conversa com personalidade aprimorada pela V2
idiomark chat profile-v2.idiomark.json

# A CLI detecta e usa os dados V2 automaticamente se disponíveis

# Gera uma única resposta
idiomark respond profile-v2.idiomark.json "What's your take on this?"

# Inicia o servidor com personalidade V2
idiomark serve profile-v2.idiomark.json -p 3000
```

---

## Uso programático

```typescript
import {
  IdiomarkReader,
  loadReader,
  buildResponsePromptFromIdiomarkFile,
} from "@idiomark/core";

// Carrega o arquivo Idiomark - detecta V2 automaticamente
const reader = await loadReader("./profile.idiomark.json");

// Verifica se há dados V2 presentes
const hasV2 = reader.getPersonalitySummary().big_five !== undefined;

// Gera resposta - usa V2 ou V1 automaticamente
const response = await reader.respond(
  "Tell me about your decision-making process",
);

// Construção de prompt ciente da V2
const prompt = buildResponsePromptFromIdiomarkFile(
  reader["idiomarkFile"], // Acessa o IdiomarkFile interno
  "What's your approach to problem-solving?",
);
```

---

## Comportamento de fallback

O sistema é **compatível com versões anteriores e futuras**:

1. **Arquivo Idiomark antigo (apenas V1)**: usa o construtor de prompts V1
2. **Arquivo Idiomark novo (V1 + V2)**: usa o construtor de prompts V2 aprimorado
3. **Arquivo apenas V2** (futuro): usa apenas as dimensões V2

```typescript
// Fallback automático em buildResponsePromptFromIdiomarkFile
const personality = idiomarkFile.personality_v2 || idiomarkFile.personality;

return personality.big_five
  ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
  : buildResponsePrompt(idiomarkFile.personality, message, options);
```

---

## Testando a V2

```bash
# Cria um arquivo Idiomark de teste com dados V2
cp examples/demo.idiomark.json test-v2.idiomark.json

# Edita para adicionar as dimensões V2
# (Adicione big_five, linguistic_markers, etc.)

# Testa com o comando chat
idiomark chat test-v2.idiomark.json

# Verifica se a V2 está sendo usada
# O system prompt deve incluir as seções V2
```

---

## FAQ

**P: A V2 vai quebrar os meus arquivos Idiomark existentes?**
R: Não. A V2 é totalmente opcional e retrocompatível. Os arquivos existentes funcionam sem alterações.

**P: Devo sempre usar a V2?**
R: Use a V2 quando precisar das dimensões de personalidade aprimoradas. Para personalidade básica, a V1 é suficiente.

**P: Como sei se a V2 está funcionando?**
R: Verifique o system prompt nos logs do servidor de inferência ou habilite o modo verboso. As seções V2 aparecerão.

**P: Posso misturar dados V1 e V2?**
R: Sim. Você pode ter o núcleo V1 + algumas dimensões V2. O sistema usa o que estiver presente.

**P: Como graduar recursos da V2 para a V1?**
R: Acompanhe as métricas de sucesso (feedback dos usuários, qualidade das saídas). Quando uma dimensão se provar valiosa, promova-a na próxima versão minor.

---

## Veja também

- [Estratégia V2](./engineering/v2-strategy.md) - Estratégia de desenvolvimento meta-style
- `types-v2.ts` - Definições de tipos da V2
- `personality-prompt.ts` - Construtores de prompt da V2

---

**Status**: Experimental - Sujeito a mudanças com base em dados e feedback.
