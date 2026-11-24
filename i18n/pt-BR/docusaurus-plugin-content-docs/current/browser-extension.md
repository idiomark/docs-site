# Extensão de Navegador do Idiomark

Injete perfis de personalidade diretamente no ChatGPT, Claude e outros assistentes de IA.

## Visão geral

A Extensão de Navegador do Idiomark leva a injeção de personalidade às suas plataformas favoritas de chat com IA. Com um único clique, você transforma respostas genéricas de IA em conversas personalizadas que refletem a sua voz ou a sua marca.

## Recursos

| Recurso | Descrição |
|----------|-------------|
| **Suporte a múltiplas plataformas** | Funciona com ChatGPT (chat.openai.com, chatgpt.com), Claude (claude.ai) e Perplexity (perplexity.ai) |
| **Injeção de personalidade** | Injeta perfis Idiomark via system prompt e interceptação de API |
| **Gerenciamento de perfis** | Importe, armazene e alterne entre múltiplos perfis de personalidade |
| **Indicadores visuais** | Veja qual personalidade está ativa na página |
| **Ativação com um clique** | Basta clicar em um perfil para injetá-lo na conversa |
| **Editor de perfis (UI)** | Crie personalidades customizadas com sliders e controles em tempo real |
| **Seletor de emojis** | Escolha avatares de personalidade entre mais de 80 emojis em 10 categorias |
| **Domínios de conhecimento** | Selecione áreas de especialidade entre mais de 70 domínios |
| **Editor de valores** | Defina valores da personalidade com ponderação de sentimento |
| **Prévia ao vivo** | Veja os system prompts gerados em tempo real |

## Instalação

### Chrome / Edge / Brave

1. Compile a extensão:
```bash
cd packages/browser-extension
pnpm install
pnpm run build
```

2. Carregue a extensão:
   - Acesse `chrome://extensions/`
   - Ative o **Modo do desenvolvedor** (alternância no canto superior direito)
   - Clique em **Carregar sem compactação**
   - Selecione a pasta `packages/browser-extension/dist`

### Firefox

1. Compile a extensão (como acima)
2. Carregue a extensão:
   - Acesse `about:debugging#/runtime/this-firefox`
   - Clique em **Carregar complemento temporário**
   - Selecione `packages/browser-extension/dist/manifest.json`

## Uso

### Uso básico

1. Acesse [chat.openai.com](https://chat.openai.com) ou [claude.ai](https://claude.ai)
2. Clique no ícone da extensão Idiomark na barra de ferramentas do navegador
3. Selecione um perfil de personalidade na lista
4. Um indicador colorido aparece no canto superior direito mostrando a personalidade ativa
5. Comece a conversar — a IA responderá com a personalidade injetada!

### Importando perfis

Você pode importar qualquer arquivo `.idiomark`:

1. Clique no ícone da extensão para abrir o popup
2. Clique em **Import .idiomark File** na parte inferior
3. Selecione um arquivo `.idiomark` ou `.idiomark.json` do seu computador
4. O perfil aparece na sua lista, pronto para uso

### Perfis de exemplo

A extensão vem com duas personalidades de demonstração:

1. **Sarcastic Developer**
   - Sarcasmo alto (90%), formalidade baixa
   - Usa humor de programação e cinismo leve
   - Perfeito para: discussões técnicas, code reviews

2. **Enthusiastic Mentor**
   - Entusiasmo alto (95%), muito encorajador
   - Usa muitos emojis e reforço positivo
   - Perfeito para: aprendizado, motivação, ensino

## Como funciona

### Métodos de injeção

A extensão usa diferentes estratégias de injeção conforme a plataforma:

#### ChatGPT (injeção de system prompt)

```
User Message → [Extension Intercepts] → Add System Message → Send to API
                                           ↓
                                    [Idiomark Personality Context]
```

1. A extensão intercepta chamadas `fetch()` à API da OpenAI
2. Injeta uma mensagem de sistema com o contexto completo da personalidade
3. A IA responde naturalmente com a personalidade aplicada

#### Claude (interceptação de mensagens)

```
User Message → [Extension Modifies] → Prepend Personality → Send to API
                        ↓
              [Idiomark Context + Original Message]
```

1. A extensão modifica as mensagens enviadas
2. Antepõe o contexto da personalidade a cada mensagem
3. A IA responde com consciência da personalidade

### Contexto da personalidade

O contexto injetado inclui:

- **Voz e tom**: tom principal, formalidade, humor, níveis de sarcasmo
- **Padrões de comunicação**: comprimento das frases, uso de emojis, pontuação
- **Domínios de especialidade**: quais tópicos essa personalidade domina
- **Valores centrais**: com o que essa personalidade se importa
- **Base de conhecimento**: termos frequentes, tópicos e conhecimento especializado

## Desenvolvimento

### Estrutura do projeto

```
packages/browser-extension/
├── src/
│   ├── manifest.json          # Extension manifest (Manifest V3)
│   ├── background.ts          # Service worker (state management)
│   ├── popup.ts/html/css      # Extension popup UI
│   ├── injected.ts            # Page context script (fetch override)
│   ├── content-scripts/
│   │   ├── chatgpt.ts        # ChatGPT-specific logic
│   │   ├── claude.ts         # Claude-specific logic
│   │   └── perplexity.ts     # Perplexity-specific logic
│   ├── components/
│   │   ├── TraitSlider.ts     # Range slider for personality traits
│   │   ├── EmojiPicker.ts     # Emoji selection component
│   │   ├── LivePreview.ts      # Real-time prompt preview
│   │   ├── KnowledgeDomainEditor.ts  # Expertise domain selector
│   │   ├── ValuesEditor.ts    # Values with sentiment weighting
│   │   ├── ProfileEditor.ts   # Main profile editor (integrates all)
│   │   └── index.ts          # Component exports
│   ├── types/
│   │   └── extension.ts       # TypeScript types
│   └── services/
│       ├── prompt-builder.ts  # Generates personality prompts
│       └── cloud-api.ts       # Idiomark.cloud API client
├── scripts/
│   └── copy-assets.js       # Post-build asset copying
├── docs/
│   └── PROFILE_EDITOR.md    # Component documentation
├── icons/                   # Extension icons (needs to be created)
├── test/
│   └── load-components.html # Component testing page
├── vite.config.ts            # Build config (Vite without CRXJS)
└── package.json
```

### Compilação

```bash
# Build de desenvolvimento (watch mode)
pnpm run dev

# Build de produção
pnpm run build
```

O processo de build:
1. O Vite empacota todos os arquivos TypeScript
2. Copia `src/manifest.json` para `dist/`
3. Move `dist/src/popup.html` para `dist/popup.html`
4. Copia o CSS e outros assets para os locais corretos

### Compilação

```bash
# Build de desenvolvimento (watch mode)
pnpm run dev

# Build de produção
pnpm run build
```

### Testes

1. Compile a extensão: `pnpm run build`
2. Carregue-a no navegador (veja Instalação acima)
3. Acesse uma plataforma suportada (ChatGPT ou Claude)
4. Abra o console do navegador (F12) para ver os logs de debug com o prefixo `[Idiomark]`
5. Tente injetar diferentes perfis e observe as respostas

## Solução de problemas

### A extensão não carrega
- Certifique-se de ter executado `pnpm run build` primeiro
- Verifique se a pasta `dist` existe e contém todos os arquivos
- Confirme que você está carregando a pasta correta

### A injeção não funciona
- Recarregue a página após selecionar um perfil
- Verifique erros no console do navegador (F12)
- Confirme que você está em um domínio suportado:
  - `chat.openai.com` / `chatgpt.com`
  - `claude.ai`

### O indicador de perfil não aparece
- O content script pode não ter carregado
- Tente recarregar a página
- Verifique se a extensão tem permissão para o site

### A personalidade não é aplicada às respostas
- A API pode ter mudado (a extensão funciona interceptando chamadas de API)
- Tente iniciar uma nova conversa
- Verifique no console os logs `[Idiomark]` mostrando injeção bem-sucedida

## Privacidade e segurança

- **Local-First**: todos os perfis são armazenados localmente no armazenamento do seu navegador
- **Sem telemetria**: a extensão não envia dados para servidores externos
- **Escopo de permissões**: solicita permissão apenas para URLs de plataformas de IA
- **Código aberto**: o código é totalmente auditável em [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)

## Editor de perfis

A extensão de navegador inclui um Editor de Perfis completo para criar personalidades customizadas:

### Criando um perfil

1. Clique no ícone da extensão
2. Clique no botão "+" ao lado de "Select Personality"
3. O modal do Editor de Perfis abre com uma interface em abas:

### Aba Voice
- **Tom principal**: slider Profissional vs Casual
- **Formalidade**: quão formal/educado ser (0-100%)
- **Humor**: quanto humor usar (0-100%)
- **Sarcasmo**: nível de sarcasmo (0-100%)
- **Entusiasmo**: nível de energia (0-100%)
- **Objetividade**: quão direto vs indireto (0-100%)

### Aba Patterns
- **Frequência de emojis**: com que frequência usar emojis (0-100%)
- **Comprimento das frases**: frases curtas vs longas (0-100%)
- **Pontuação**: pontuação mínima vs expressiva (0-100%)

### Aba Knowledge
Selecione domínios de especialidade entre mais de 70 opções em categorias:
- Tecnologia (software-dev, web-dev, devops, cybersecurity, etc.)
- Negócios (management, marketing, sales, finance, etc.)
- Criativo (design, photography, music-production, etc.)
- E 9 categorias adicionais

### Aba Values
Defina valores da personalidade com ponderação de sentimento:
- Selecione os valores (growth, honesty, creativity, etc.)
- Escolha o sentimento: negativo (-1), neutro (0) ou positivo (+1)
- Exemplos:
  - "Honesty" (+1): valoriza verdade e transparência
  - "Privacy" (+1): protege informações pessoais
  - "Growth" (0): posição neutra sobre autodesenvolvimento

### Aba Preview
- Veja o system prompt gerado em tempo real
- Alterne entre os formatos de ChatGPT, Claude e Perplexity
- Ajuste os sliders e veja atualizações imediatas

## Roadmap

- [ ] Suporte a mais plataformas de IA (Copilot, Gemini, etc.)
- [ ] Compartilhamento de perfis e exportação para arquivos .idiomark
- [ ] Importação de perfis do Idiomark.cloud
- [ ] Dashboard de analytics de uso
- [ ] Instruções customizadas por perfil
- [ ] Ícones da extensão (criar src/icons/*.png)

## Contribuição

Contribuições são bem-vindas! Veja:
- [CONTRIBUTING.md](/contributing) — diretrizes gerais de contribuição
- [README da Browser Extension](https://github.com/idiomark/idiomarkengine/tree/main/packages/browser-extension) — detalhes técnicos

## Licença

BUSL 1.1 © 2025 Idiomark Contributors
