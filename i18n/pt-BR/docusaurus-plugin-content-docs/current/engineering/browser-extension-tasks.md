# Extensão de navegador da Idiomark - tarefas restantes

## ✅ Concluído (apenas local)
- [x] Detecção de plataformas (ChatGPT, Claude, Perplexity)
- [x] Armazenamento local de perfis (chrome.storage.local)
- [x] Construção do prompt de personalidade
- [x] Injeção de perfil via content scripts
- [x] Indicador visual (badge de perfil ativo)
- [x] Perfis de exemplo incluídos
- [x] Tratamento de navegação em SPAs

## 🚧 Componentes faltantes

### Alta prioridade

#### 1. Backend da API em nuvem da Idiomark
**Status:** bloqueado na implantação da API externa
**Arquivos:** nenhum (novo serviço)
**Esforço:** 2-3 dias

**Endpoints necessários:**
```
POST   /api/v1/auth/oauth          - OAuth token exchange
GET    /api/v1/profiles           - List user profiles
POST   /api/v1/profiles           - Upload profile
PUT    /api/v1/profiles/:id        - Update profile
DELETE /api/v1/profiles/:id     - Delete profile
POST   /api/v1/profiles/:id/share  - Generate share token
GET    /api/v1/profiles/import/:token - Import shared profile
```

**Stack tecnológico:** Fastify/Express + PostgreSQL + Redis

---

#### 2. Criptografia real (Libsodium)
**Status:** apenas template
**Arquivos:** `packages/browser-extension/src/services/cloud-api.ts`
**Esforço:** 1 dia

**Atual:**
```typescript
private encryptProfile(profile: IdiomarkProfile): string {
  // TODO: Implement proper encryption using Libsodium
  return btoa(JSON.stringify(profile))  // ❌ Not real encryption
}
```

**Necessário:**
```typescript
import { crypto_secretbox, crypto_secretbox_easy } from 'libsodium-wrappers'

export class EncryptionService {
  async encryptProfile(profile: IdiomarkProfile, key: Uint8Array): Promise<EncryptedProfile> {
    const message = msgpack.encode(profile)
    const nonce = randombytes_buf(crypto_secretbox_NONCEBYTES)
    // ... actual Libsodium encryption
  }

  async decryptProfile(encrypted: EncryptedProfile, key: Uint8Array): Promise<IdiomarkProfile> {
    // ... actual Libsodium decryption
  }
}
```

---

#### 3. Suporte à plataforma X (Twitter)
**Status:** não iniciado
**Arquivos:** é preciso criar `src/content-scripts/x.ts`
**Esforço:** 4-6 horas

**Específicos da plataforma:**
- Injeção no compositor de tweets (não interface de chat)
- Tratamento do limite de caracteres (280 caracteres)
- Lógica de inserção de hashtags
- Seletores de UI diferentes (integração Grok)

---

#### 4. Suporte à plataforma Copilot
**Status:** não iniciado
**Arquivos:** é preciso criar `src/content-scripts/copilot.ts`
**Esforço:** 4-6 horas

**Específicos da plataforma:**
- Integração com o Bing Chat
- OAuth de conta Microsoft
- Estrutura de contexto de conversa diferente

---

### Prioridade média

#### 5. UI de edição de perfis
**Status:** apenas template (popup.html existe, mas é básico)
**Arquivos:** `src/popup.ts`, `src/popup.html`, `src/popup.css`
**Esforço:** 3-5 dias

**Funcionalidades necessárias:**
- Sliders de personalidade em tempo real (tom, formalidade, humor etc.)
- Pré-visualização ao vivo do prompt gerado
- Construtor visual de traços
- Seletor de emojis para os emojis principais
- Editor de domínios de conhecimento
- Editor de sentimento de valores

---

#### 6. Analytics de uso
**Status:** não iniciado
**Arquivos:** `packages/browser-extension/src/services/analytics.ts`
**Esforço:** 2-3 dias

**Eventos a rastrear:**
- Eventos de injeção de perfil
- Uso de plataformas (quais plataformas mais usadas)
- Taxas de erro
- Sucesso/falha de sincronização
- Criação/exclusão de perfis

**Privacidade:** anônimo, apenas local (nenhum dado do usuário enviado a servidores)

---

### Baixa prioridade (desejável)

#### 7. Compartilhamento/exportação de perfis
**Status:** não iniciado
**Esforço:** 2-3 dias

**Funcionalidades:**
- Exportar perfil como arquivo .idiomark
- Copiar link de compartilhamento para a área de transferência
- Código QR para importação no celular
- Alternância de perfil público/privado

---

#### 8. Publicação na Chrome Web Store
**Status:** não pronto
**Esforço:** 1 semana

**Checklist:**
- [ ] Criar a listagem da loja (screenshots, descrição)
- [ ] Pagamento da taxa de desenvolvedor de $5
- [ ] Página de política de privacidade
- [ ] Termos de serviço
- [ ] Submeter para revisão
- [ ] Conduzir o processo de revisão

---

## Atribuição de agentes recomendada

**Agente 1: Backend da API em nuvem** (agente de uso geral)
- Construir servidor de API Fastify/Express
- Implementar todos os endpoints
- Configuração do esquema PostgreSQL
- Camada de cache Redis
- Tratamento de tokens OAuth

**Agente 2: Content script da plataforma X** (agente de uso geral)
- Criar `src/content-scripts/x.ts`
- Implementar detecção do compositor de tweets
- Tratamento do limite de caracteres
- Lógica de hashtags/menções
- Testar injeção na interface Grok

**Agente 3: Criptografia com Libsodium** (agente de uso geral)
- Substituir a codificação base64 por criptografia real
- Gerar pares de chaves
- Criptografar/descriptografar perfis
- Integrar com o cliente da API em nuvem

---

## Ordem de execução

1. **Iniciar Agente 1** (API em nuvem) - bloqueia os Agentes 2 e 3 (precisam de criptografia + API para compartilhar)
2. **Iniciar Agente 2** (plataforma X) - independente
3. **Iniciar Agente 3** (criptografia) - depois que o Agente 1 tiver os endpoints da API prontos

---

## Estimativa de tempo

| Tarefa | Esforço | Dependências |
|-------|----------|--------------|
| Backend da API em nuvem | 2-3 dias | Nenhuma |
| Suporte à plataforma X | 4-6 horas | Nenhuma |
| Criptografia Libsodium | 1 dia | API em nuvem (para testes) |
| **Caminho crítico total** | **~5-7 dias** | |

---

*Pronto para iniciar agentes. Qual você gostaria que eu começasse primeiro?*
