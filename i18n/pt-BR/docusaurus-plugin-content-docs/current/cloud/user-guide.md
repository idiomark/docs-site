# Idiomark Cloud — Documentação do Usuário

Sua identidade, em todos os lugares. O Idiomark Cloud fornece identidade self-sovereign para perfis de personalidade de IA.

## Visão Geral

O Idiomark Cloud permite criar uma única conta usando qualquer provedor OAuth e, em seguida, usar essa identidade em todas as plataformas de IA. Seu perfil de personalidade viaja com você.

### Recursos Principais

- **Uma conta, muitos adaptadores** — Conecte-se via GitHub, X, Discord ou Bluesky
- **Identidade self-sovereign** — Você é o dono das suas chaves, não nós
- **Sem senha** — Sua conta conectada É a sua identidade
- **Perfis portáteis** — Exporte sua personalidade para qualquer IA

---

## Primeiros Passos {#getting-started}

### Crie Sua Conta

1. Acesse [cloud.idiomark.org](https://cloud.idiomark.org)
2. Clique no seu adaptador preferido (GitHub, X, Discord, etc.)
3. Autorize com o provedor
4. Sua identidade é criada automaticamente

> **Observação:** Sua chave privada é gerada localmente e enviada APENAS uma vez durante o cadastro. Guarde-a com segurança — não podemos recuperá-la.

---

## Dashboard

A página principal da nuvem mostra os adaptadores disponíveis e permite conectar novas contas.

### Conectando Adaptadores

1. Clique em qualquer botão de adaptador
2. Conclua a autorização OAuth
3. Seu adaptador agora está vinculado

---

## Página de Perfil {#profile-page}

Visualize e gerencie seu perfil de personalidade em `/cloud/profile`.

### O Que Você Verá

| Seção | Descrição |
|---------|-------------|
| **Voz** | Seu estilo de comunicação (tom, formalidade, humor) |
| **Domínios** | Suas áreas de especialização com pontuações de confiança |
| **Valores** | Tópicos com os quais você se importa, com sentimento |
| **JSON Bruto** | Visão técnica (oculta por padrão) |

### Ações

- **Compartilhar** — Gera um link compartilhável para o seu perfil
- **Baixar** — Exporta seu perfil como JSON

### Segurança

- O JSON bruto fica oculto por padrão (clique em "Show" para revelar)
- Trate como se estivesse visualizando uma senha — exiba apenas quando necessário

---

## Página da Conta {#account-page}

Gerencie sua identidade e adaptadores conectados em `/cloud/account`.

### Sua Identidade

Mostra:
- Seu ID de usuário exclusivo
- Quando sua identidade foi criada
- Sua chave pública (segura para compartilhar)

### Adaptadores Conectados

Veja quais provedores estão vinculados à sua conta:
- Veja o status da conexão
- Conecte adaptadores adicionais
- Desconecte adaptadores

### Zona de Perigo

**Excluir Identidade** — Remove permanentemente sua conta e todos os dados.

> **Aviso:** Esta ação é irreversível. Você precisa digitar `DELETE MY IDENTITY` para confirmar.

---

## Recursos de Segurança

### Logout

Clique em **Logout** na barra de navegação para encerrar sua sessão.

### Proteção contra Exclusão

Excluir sua identidade exige digitar a frase exata `DELETE MY IDENTITY` para evitar exclusões acidentais.

### Alternância de JSON Bruto

Os dados do perfil em formato JSON ficam ocultos por padrão. Clique em "Show" apenas quando precisar da visão técnica.

---

## Perguntas Frequentes

### O que acontece se eu perder minha chave privada?

Sua chave privada é gerada durante o cadastro e enviada a você UMA vez. Se você a perder:
- Você ainda pode fazer login via seu adaptador conectado
- Você não consegue provar a posse da sua identidade criptograficamente
- Considere criar uma nova identidade e transferir seu perfil

### Posso ter múltiplas identidades?

Sim, mas cada identidade requer uma conta separada com um adaptador ou e-mail diferente.

### Meus dados de personalidade são criptografados?

Os dados do perfil são armazenados com segurança. Para máxima privacidade, considere executar o Idiomark localmente.

### Quais adaptadores são suportados?

Atualmente suportados:
- GitHub
- X (Twitter)
- Discord
- Bluesky
- Mastodon (em breve)
- LinkedIn (em breve)
- Reddit (em breve)

---

## Precisa de Ajuda?

- [Documentação](/)
- [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- [Comunidade no Discord](https://discord.gg/idiomark)
