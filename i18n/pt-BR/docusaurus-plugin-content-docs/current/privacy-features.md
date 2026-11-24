# Recursos de privacidade do Idiomark, explicados

> **Para humanos normais, não criptógrafos.**

---

## Por que os recursos de privacidade importam

O Idiomark lida com o seu **perfil de personalidade** - quem você é, como você se comunica, o que você valoriza. Isso é algo sensível. Se alguém tiver acesso a ele, conhece você melhor do que os seus amigos.

Esses recursos de privacidade garantem:
1. Que o código que você instala é realmente o código que publicamos
2. Que, mesmo se você for hackeado, suas conversas passadas permanecem secretas
3. Que os seus dados de sincronização são criptografados de ponta a ponta - nem os nossos servidores conseguem lê-los

---

## Recurso 1: Builds reproduzíveis

### O problema

Você baixa o `@idiomark/core` do npm. O código no GitHub parece seguro. Mas...

**Como você sabe que o pacote do npm foi realmente construído a partir daquele código do GitHub?**

```
Código no GitHub ──build──> Pacote npm

        ??? Alguém adulterou isso? ???
```

Alguém poderia:
- Hackear o servidor de build
- Inserir código que rouba os seus dados
- Publicar o pacote "envenenado"

Você nunca saberia. Parece legítimo. Mesmo número de versão. Mesmo publicador. Mas não é o que está no GitHub.

### A solução

Pense nisso como uma **receita**:

1. **Todos usam exatamente a mesma receita** - mesma temperatura do forno, mesmos ingredientes, mesmo tempo
2. **Todos obtêm exatamente o mesmo resultado** - 100 pessoas assam, 100 bolos idênticos
3. **Publicamos uma "impressão digital"** - um resumo matemático de como o resultado deve ser
4. **Você verifica localmente** - asse você mesmo, compare as impressões digitais

```
Seu build ──fingerprint──> Hash A
                              │
                              ├── Deu match? ✅ Você está seguro
                              │
Nosso publicado ─fingerprint─> Hash B
```

### Como usar

```bash
# Verifica um pacote específico
idiomark verify @idiomark/core

# Saída:
# 🔍 Verifying package integrity...
#    Package: @idiomark/core
#
#    Fetching published manifest...
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
```

#### Mais exemplos

```bash
# Verifica com listagem detalhada de arquivos
idiomark verify @idiomark/core --verbose

# Saída:
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
#
#    Files verified:
#    ✓ index.mjs
#    ✓ index.d.ts
#    ✓ crypto/index.mjs
#    ✓ crypto/index.d.ts
#    ... and 8 more

# Verifica vários pacotes
idiomark verify @idiomark/sdk
idiomark verify @idiomark/sync

# Para desenvolvimento: verifica contra o build local
idiomark verify @idiomark/core --local
```

#### O que acontece quando a verificação falha

```bash
idiomark verify @idiomark/core

# Saída:
# ❌ @idiomark/core v1.0.0 FAILED
#
#    Mismatched files:
#    ✗ index.mjs (hash mismatch)
#    ✗ crypto/ratchet.mjs (missing)
#
# ⚠️  Package may have been tampered with!
#    Do not use this package. Reinstall from official sources.
```

Se a verificação falhar, **não use o pacote** - algo está errado.

### Contra o que isso protege

| Ameaça | Protegido? |
|--------|------------|
| Hacker modifica código no npm | ✅ Sim |
| Servidor de build comprometido | ✅ Sim |
| Funcionário malicioso do npm | ✅ Sim |
| Ataque man-in-the-middle | ✅ Sim |
| Você modificando o próprio código | ❌ Não (essa é com você) |

---

## Recurso 2: Forward secrecy

### O problema

A maioria das criptografias usa **uma chave** para tudo. Como uma chave de casa.

```
Sua chave ──abre──> Todas as suas mensagens, para sempre
```

Se alguém rouba a sua chave:
- ✅ Pode ler as mensagens de **hoje**
- ✅ Pode ler as mensagens de **amanhã**
- ✅ Pode ler as mensagens de **5 anos atrás**

**Uma chave = tudo o que você já disse fica exposto.**

### A solução

Em vez de uma chave, use **uma chave nova para cada mensagem**. E depois destrua-a.

```
Mensagem 1 ──Chave A──> Criptografa ──Envia──> APAGA a Chave A
Mensagem 2 ──Chave B──> Criptografa ──Envia──> APAGA a Chave B
Mensagem 3 ──Chave C──> Criptografa ──Envia──> APAGA a Chave C
```

Agora, se alguém roubar o seu dispositivo:

- ✅ Pode ler as mensagens de **hoje** (a chave atual existe)
- ❌ NÃO PODE ler ontem (chave apagada)
- ❌ NÃO PODE ler o mês passado (chave apagada)
- ❌ NÃO PODE ler o ano passado (chave apagada)

**O passado permanece secreto. É isso que significa "forward" na forward secrecy.**

### Mas como a outra pessoa descriptografa?

Boa pergunta! Aqui está a mágica:

1. Você e o seu amigo compartilham uma **seed secreta** (trocada com segurança, uma única vez)
2. Ambos podem **cultivar a mesma árvore de chaves** a partir dessa seed
3. Quando você precisa da Chave nº 5, ambos a geram a partir da seed - não é preciso enviar nada
4. Depois de usar a Chave nº 5, ambos a apagam
5. Quando você precisa da Chave nº 6, ambos a geram da mesma forma

```
Seed secreta
    │
    ├── Você gera: Chave 1, Chave 2, Chave 3...
    │
    └── Amigo gera: Chave 1, Chave 2, Chave 3...

    (As mesmas chaves! Nada é enviado! Ambos apagam após o uso!)
```

É como se ambos tivessem a mesma receita. Cada um pode assar a "Chave nº 5" sempre que precisar. Mas, uma vez usada, a receita manda "jogar fora". Um hacker que rouba a receita **hoje** não consegue descobrir como eram a "Chave nº 1 até a Chave nº 1000", porque elas foram assadas, usadas e jogadas fora.

### Contra o que isso protege

| Ameaça | Protegido? |
|--------|------------|
| Dispositivo roubado hoje | ✅ Mensagens passadas seguras |
| Senha comprometida | ✅ Mensagens passadas seguras |
| Governo apreende o notebook | ✅ Mensagens passadas seguras |
| Chave atual vazada | ✅ Apenas as mensagens atuais expostas |
| Alguém grava tráfego criptografado por anos e depois obtém a chave | ✅ Ainda não consegue descriptografar o tráfego antigo |

### Resumo visual

```
SEM forward secrecy:
═══════════════════════

Chave comprometida ──────────────────────────────────> 🔴 TODAS as mensagens expostas

Mensagens: [Jan] [Fev] [Mar] [Abr] [Mai] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Expostas:  [Jan] [Fev] [Mar] [Abr] [Mai] [Jun] [Jul]  😱


COM forward secrecy:
════════════════════

Chave comprometida ──────────────────────────────────> 🟡 Só AGORA exposta

Mensagens: [Jan] [Fev] [Mar] [Abr] [Mai] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Chaves:     [del] [del] [del] [del] [del] [del] [active]
Expostas:                                    [Jul] apenas  😌
```

---

## Recurso 3: Sync seguro

### O problema

Você quer sincronizar o seu perfil Idiomark entre dispositivos. Mas...

**Como sincronizar sem revelar os seus dados ao servidor?**

```
Seu dispositivo ──sync──> Servidor ──sync──> Seu outro dispositivo

        ??? O servidor consegue ler os seus dados? ???
```

Sync tradicional: o servidor vê tudo. Mesmo que esteja criptografado "em repouso", o servidor pode descriptografar quando precisar.

### A solução

**Criptografia de ponta a ponta com forward secrecy.**

```
Seu dispositivo ──criptografado──> Servidor ──criptografado──> Seu outro dispositivo

        O servidor só vê blobs criptografados
        Ele NUNCA consegue ler os seus dados
```

Além disso, cada mensagem de sincronização usa uma chave diferente. Então, mesmo que:
- O servidor seja hackeado
- O seu dispositivo seja roubado
- Alguém grave todo o tráfego

...as suas sincronizações passadas permanecem secretas.

### Como funciona

Quando dois dispositivos querem sincronizar:

1. **Eles se cumprimentam** - trocam chaves públicas (seguro compartilhar publicamente)
2. **Derivam segredos compartilhados** - ambos os dispositivos calculam as mesmas chaves de criptografia
3. **Cada sincronização usa uma chave nova** - as chaves antigas são apagadas após o uso
4. **O servidor apenas repassa mensagens** - não consegue descriptografar nada

```
Dispositivo A: "Aqui está a minha chave pública"
Dispositivo B: "Aqui está a minha também"
Ambos:     *calculam secretamente as mesmas chaves*
Dispositivo A: "Aqui estão os dados de sync criptografados (Chave nº 1)"
Ambos:     *apagam a Chave nº 1*
Dispositivo B: "Aqui está a resposta criptografada (Chave nº 2)"
Ambos:     *apagam a Chave nº 2*
```

### Contra o que isso protege

| Ameaça | Protegido? |
|--------|------------|
| O servidor lê os seus dados | ✅ Sim |
| Servidor hackeado | ✅ Sincronizações passadas seguras |
| Seu dispositivo roubado | ✅ Sincronizações passadas seguras |
| Tráfego de rede gravado | ✅ Não dá para descriptografar depois |
| Administrador de servidor malicioso | ✅ Não consegue ler os seus dados |

---

## TL;DR

| Recurso | Em palavras simples | Por que importa |
|---------|---------------|----------------|
| **Builds reproduzíveis** | Verifique que ninguém adulterou o código que você baixou | Confiar no software que você está executando |
| **Forward secrecy** | Se você for hackeado hoje, o seu passado permanece secreto | O seu histórico fica protegido |
| **Sync seguro** | Os seus dados de sincronização são criptografados de ponta a ponta com forward secrecy | Nem o servidor consegue ler os seus dados |

---

## Para desenvolvedores: usando o sync seguro

O Idiomark Sync agora inclui sincronização criptografada de ponta a ponta com forward secrecy. Veja como usá-la:

### Configurando uma sessão segura

```typescript
import { SecureSyncSession } from '@idiomark/sync'

// Alice (iniciadora) cria uma oferta
const aliceSession = new SecureSyncSession()
const offer = await aliceSession.createOffer()

// Envia a oferta para o Bob (por qualquer canal - é seguro compartilhar)
sendToBob(offer)

// Bob (respondedor) aceita a oferta
const bobSession = new SecureSyncSession()
const answer = await bobSession.acceptOffer(offer)

// Envia a resposta de volta para a Alice
sendToAlice(answer)

// Alice conclui o handshake
await aliceSession.completeHandshake(answer)

// Agora ambos podem enviar mensagens criptografadas!
```

### Enviando dados criptografados

```typescript
// Alice envia uma atualização de sincronização
const encrypted = await aliceSession.send({
  type: 'sync',
  data: { /* your sync data */ },
  timestamp: Date.now()
})

// Bob recebe e descriptografa
const decrypted = await bobSession.receive(encrypted)
console.log(decrypted.data) // { /* your sync data */ }
```

### Por que isso é seguro

1. **Cada mensagem usa uma chave diferente** - mesmo que alguém consiga uma chave, não consegue ler as outras mensagens
2. **As chaves são apagadas após o uso** - mensagens passadas não podem ser descriptografadas
3. **O servidor nunca vê texto puro** - apenas blobs criptografados
4. **O estado da sessão pode ser salvo** - mas é criptografado com a sua própria chave

### Salvando o estado da sessão

```typescript
// Salva a sessão para depois (criptografa com a sua própria chave)
const savedState = await aliceSession.exportState('my-secret-password')

// Mais tarde, restaura a sessão
const newSession = new SecureSyncSession()
await newSession.importState(savedState, 'my-secret-password')

// Continua de onde parou
const encrypted = await newSession.send({ ... })
```

### O que acontece por baixo dos panos

```
Alice                                          Bob
  │                                              │
  │───── Oferta (chave pública) ────────────────────>│
  │                                              │
  │<──── Resposta (chave pública) ───────────────│
  │                                              │
  │    Ambos derivam AS MESMAS chaves de criptografia         │
  │    a partir das chaves públicas trocadas           │
  │                                              │
  │───── Mensagem criptografada nº 1 ────────────────>│
  │       (Chave A, depois apaga a Chave A)            │
  │                                              │
  │<──── Mensagem criptografada nº 2 ────────────│
  │       (Chave B, depois apaga a Chave B)            │
  │                                              │
```

Mesmo que alguém grave todas as mensagens criptografadas E roube o seu dispositivo depois, **não é possível** descriptografar as mensagens antigas - essas chaves já se foram.

---

## Para desenvolvedores

Se você quiser os detalhes técnicos:

- **Builds reproduzíveis**: [ADR-011](/engineering/adr#adr-011)
- **Forward secrecy**: [ADR-012](/engineering/adr#adr-012)

---

*Dúvidas? Abra uma issue no GitHub ou entre no nosso Discord.*
