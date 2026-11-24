# Arquitetura do Idiomark v2.0

**Status**: Vision | **Versão**: 2.0.0 | **Data**: Fevereiro de 2026

---

## Visão Geral dos Componentes Universais

A visão do Idiomark v2.0 estende a arquitetura atual com **pacotes universais** para suporte infinito a plataformas:

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Universal)                 │
│  • Extended extraction, validation, generation   │
│  • V1 Core + V2 Experimental dimensions        │
│  • Universal adapter framework for community      │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/adapters (∞)              │
│  • 60+ stable adapters (current)            │
│  • Community framework for infinite expansion      │
│  • Any platform with API or public content       │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/cli (Universal)            │
│  • Cross-platform extraction                  │
│  • Universal personality capture             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Universal)           │
│  • Demo and universal results page                 │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/storage (New)               │
│  • Multi-provider cloud storage                     │
│  • Encrypted Idiomark vault                             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                @idiomark/sync (New)                  │
│  • Real-time synchronization across devices        │
└─────────────────────────────────────────────────────┘
```

---

## Fluxo de Dados Estendido

```
User → CLI → Universal Adapters → Raw Content → Universal Analyzer → Idiomark File v2.0
```

### Categorias de Adaptadores Universais (Visão)

| Categoria              | Atual | Visão (v2.0)                              |
| --------------------- | ------- | ------------------------------------------ |
| **Redes Sociais**      | 12+     | ∞ (todas as plataformas, atuais + futuras)        |
| **Desenvolvimento**       | 7+      | ∞ (todas as plataformas de desenvolvimento)              |
| **Fóruns**            | 6+      | ∞ (todos os fóruns e comunidades)             |
| **Chat e Mensageria**  | 5+      | ∞ (todas as plataformas de comunicação)            |
| **Plataformas de Conteúdo** | 12+     | ∞ (todas as plataformas de criação de conteúdo)         |
| **Profissional**      | 3+      | ∞ (todas as redes profissionais)              |
| **Gaming**            | 7+      | ∞ (todas as plataformas de gaming)                   |
| **Saúde e Fitness**  | 4+      | ∞ (todas as plataformas de saúde)                   |
| **E-mail**             | 2+      | ∞ (todos os provedores de e-mail)                    |
| **Qualquer Plataforma**      | —       | Framework universal para expansão infinita |

---

## Responsabilidades do Núcleo Universal

| Componente         | V1.0 (Atual)                                              | V2.0 (Visão)                                                         |
| ----------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| **@idiomark/core**     | Dimensões V1 (voice, patterns, domains, values, knowledge) | Dimensões V1 + V2 (Big Five, marcadores linguísticos, padrões cognitivos) |
| **@idiomark/adapters** | 60 adaptadores de plataforma                                        | Framework universal + adaptadores infinitos impulsionados pela comunidade              |
| **@idiomark/cli**      | Extração e validação V1                                | Extração universal + análise das dimensões v2                          |
| **@idiomark/web**      | Interface de demonstração V1                                           | Interface universal suportando todas as dimensões                         |

---

## Framework Comunitário de Adaptadores

A visão da v2.0 inclui um **registro de adaptadores impulsionado pela comunidade**:

```typescript
// Universal Adapter Interface
interface UniversalAdapter {
  register(): Promise<void>;
  fetchContent(user: string): Promise<UniversalContent[]>;
  normalizeContent(raw: any): UniversalNormalizedContent;
}

// Community contributions
interface AdapterRegistry {
  list(): Promise<AdapterMetadata[]>;
  verify(adapter: UniversalAdapter): Promise<boolean>;
  submit(adapter: UniversalAdapter): Promise<void>;
}
```

**→ Qualquer desenvolvedor pode construir e submeter adaptadores para qualquer plataforma.**

---

## Limitações do Sistema (Atual → Visão)

| Área                       | Atual (V1.0)         | Visão (V2.0)                                                       |
| -------------------------- | ---------------------- | ------------------------------------------------------------------- |
| **Cobertura de plataformas**      | 60 adaptadores            | ∞ adaptadores via framework comunitário                                  |
| **Dimensões de personalidade** | Núcleo V1 (5 dimensões) | V1 + V2 estendido (Big Five, marcadores linguísticos, padrões cognitivos) |
| **Suporte a idiomas**       | 8 idiomas            | Universal (todos os idiomas)                                           |
| **Autenticação**         | Chaves de API manuais        | Fluxo OAuth universal                                                |
| **Armazenamento**                | Arquivos locais            | Armazenamento em nuvem criptografado + sync                                      |

---

## Arquitetura de Contribuição da Comunidade

```
┌───────────────────────────────────────────────────┐
│              Community Contributors                │
│  • Adapter developers                          │
│  • Platform maintainers                     │
│  • Test suite contributors                  │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│         Adapter Registry & Verification          │
│  • Automated testing                       │
│  • Schema validation                      │
│  • Quality metrics                          │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│            Universal Adapter Repository         │
│  • All verified adapters                    │
│  • Community ratings                        │
│  • Usage statistics                         │
└───────────────────────────────────────────────────┘
```

---

## Arquitetura de Privacidade de Dados

### Princípios de Privacidade (v2.0)

| Princípio                  | Implementação                                |
| -------------------------- | --------------------------------------------- |
| **Consentimento do Usuário**           | Opt-in explícito para cada plataforma             |
| **Minimização de Dados**      | Coletar apenas os dados de personalidade necessários       |
| **Direito de Exclusão**      | Usuários podem excluir arquivos Idiomark do armazenamento em nuvem |
| **Sem Armazenamento Bruto**         | Dados brutos de plataforma nunca armazenados permanentemente    |
| **Criptografia no Lado do Cliente** | AES-256-GCM antes do upload para a nuvem               |

### Fluxo de Armazenamento Criptografado

```
Local Idiomark File
       ↓
Client-Side Encryption (AES-256-GCM)
       ↓
Encrypted Upload to @idiomark/storage
       ↓
Decryption on Device
       ↓
Universal Usage
```

---

## Integração com IA de Próxima Geração

Injeção de personalidade universal para qualquer sistema de IA:

```typescript
// Works with any AI provider
const providers = ["openai", "anthropic", "google", "meta", "cohere", "xai"];

for (const provider of providers) {
  const response = await provider.generate({
    prompt: userQuery,
    personality: universalIdiomark, // Same Idiomark file works everywhere
    dimensions: ["v1", "v2"], // Include all personality dimensions
    model: "latest",
  });

  console.log(`${provider}:`, response.content);
}
```

---

## Metas de Performance (Visão v2.0)

| Métrica               | V1.0         | Meta V2.0                   |
| -------------------- | ------------ | ----------------------------- |
| **Tempo de Extração**  | `<30s`       | `<60s` (com dimensões v2)   |
| **Tamanho do Arquivo**        | `~50KB`      | `~100KB` (com dimensões v2) |
| **Cobertura de Adaptadores** | 60 plataformas | ∞ plataformas via comunidade     |
| **Suporte a Idiomas** | 8 idiomas  | Universal (todos os idiomas)     |

---

**Copyright © 2026 Idiomark Contributors**

**Licença**: MIT
