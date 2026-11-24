# Idiomark Cloud — Notas de Segurança

Considerações de segurança e proteções implementadas.

## Modelo de Ameaças {#threat-model}

### Contra o Que Protegemos

| Ameaça | Mitigação |
|--------|------------|
| Tomada de conta | Chaves self-sovereign, autenticação apenas via OAuth |
| Exclusão acidental de dados | Confirmação por digitação para ações destrutivas |
| Sequestro de sessão | Cookies httpOnly, flag secure |
| Acesso não autorizado | Expiração do JWT, funcionalidade de logout |
| Divulgação de informações | Dados sensíveis ocultos por padrão |

### Contra o Que Ainda Não Protegemos

| Ameaça | Status | Plano |
|--------|--------|------|
| Provedor OAuth comprometido | Parcial | Adicionar 2FA |
| Acesso físico ao dispositivo | Não protegido | Adicionar confiança de dispositivo |
| Engenharia social | Parcial | Educação do usuário |

---

## Medidas de Segurança Implementadas {#implemented-security-measures}

### 1. Identidade Self-Sovereign

Os usuários são donos de suas chaves criptográficas:
- **Chave privada** gerada no lado do cliente
- **Chave privada** enviada ao servidor UMA vez durante o cadastro
- **Chave privada** armazenada na extensão de navegador do usuário
- O servidor armazena apenas a **chave pública**

```
┌─────────────────────────────────────────────────┐
│                    SIGNUP                        │
│                                                  │
│  Browser generates Ed25519 key pair             │
│  Private key ──────────────────────────────┐    │
│                                             │    │
│  Public key ──► Sent to server             │    │
│  Private key ──► Returned to user ONCE     │    │
│                       │                        │
│                       ▼                        │
│  Server stores: public_key ONLY              │
│                                                  │
└─────────────────────────────────────────────────┘
```

### 2. Autenticação por Challenge-Response

Usuários recorrentes provam identidade sem enviar segredos:

```
1. Browser requests challenge
2. Server returns random string
3. Browser signs with private key
4. Server verifies with stored public key
5. JWT issued on success
```

**Por que isso importa:**
- Nenhuma senha transmitida
- A chave privada nunca sai do navegador
- A challenge previne ataques de replay

### 3. Botão de Logout

Os usuários podem encerrar sua sessão:
- Localizado na barra de navegação
- Limpa o cookie de sessão
- Redireciona para a home
- Exige reautenticação

### 4. Proteção contra Exclusão de Identidade

Excluir uma identidade exige:
1. Clicar em "Delete Identity"
2. Digitar exatamente: `DELETE MY IDENTITY`
3. O botão habilita apenas quando o texto corresponde
4. Clicar em "Delete Forever"

**Justificativa:**
- Previne cliques acidentais
- Força uma decisão consciente
- Padrão consagrado (GitHub, AWS)

### 5. JSON Bruto Oculto por Padrão

Dados do perfil em formato JSON:
- Ocultos atrás da alternância "Show/Hide"
- Como visualizar uma senha
- Reduz a exposição acidental de dados

### 6. Validação de Entrada

Todas as entradas do usuário são validadas:
- Whitelist de provedores OAuth
- Formato da string de challenge
- Formato da assinatura

---

## Classificação de Dados

### Dados Públicos
- Dados de personalidade do perfil (voz, domínios, valores)
- Chave pública
- Nome de usuário/nome de exibição

### Dados Privados
- Chave privada (do usuário, nunca armazenada no servidor após o cadastro)
- Tokens OAuth
- Cookies de sessão

### Operações Sensíveis
- Excluir identidade
- Desconectar adaptador
- Exportar perfil

---

## Recomendações de Segurança para Usuários {#security-recommendations-for-users}

### Faça
✅ Guarde sua chave privada com segurança (gerenciador de senhas)
✅ Use um gerenciador de senhas para contas OAuth
✅ Faça logout em computadores compartilhados
✅ Revise os adaptadores conectados regularmente

### Não Faça
❌ Compartilhe sua chave privada
❌ Use em computadores públicos/compartilhados sem fazer logout
❌ Conecte contas OAuth nas quais não confia
❌ Ignore atividades suspeitas

---

## Relatando Problemas de Segurança {#reporting-security-issues}

Encontrou uma vulnerabilidade? Por favor, relate com responsabilidade:

1. **Não** abra uma issue pública
2. E-mail: security@idiomark.org
3. Inclua:
   - Descrição da vulnerabilidade
   - Passos para reproduzir
   - Impacto potencial
   - Suas informações de contato

Respondemos em até 48 horas e divulgamos as correções publicamente depois que os usuários tiveram tempo de se atualizar.

---

## Checklist de Segurança

Antes de implantar em produção:

- [ ] Todos os endpoints exigem autenticação (exceto os públicos)
- [ ] Segredos do JWT são fortes e rotacionados
- [ ] Apenas HTTPS
- [ ] Cookies httpOnly para sessões
- [ ] Rate limiting nos endpoints de autenticação
- [ ] Validação de entrada em todos os endpoints
- [ ] Mensagens de erro não vazam informações
- [ ] Logging de eventos de segurança
- [ ] Timeout de sessão configurado
- [ ] 2FA disponível (futuro)

---

## Melhorias Recentes de Segurança

| Data | Melhoria |
|------|-------------|
| 2026-02-18 | Botão de logout adicionado |
| 2026-02-18 | Exclusão exige confirmação por digitação |
| 2026-02-18 | JSON bruto oculto atrás de alternância |
| 2026-02-18 | Autenticação por challenge-response |

---

## Roadmap de Segurança

### Q1 2026
- [ ] Autenticação de dois fatores
- [ ] Confiança/rastreamento de dispositivo
- [ ] UI de gerenciamento de sessão
- [ ] Log de auditoria

### Q2 2026
- [ ] Suporte a chave de hardware (YubiKey)
- [ ] Autenticação biométrica
- [ ] Detecção de atividade suspeita
