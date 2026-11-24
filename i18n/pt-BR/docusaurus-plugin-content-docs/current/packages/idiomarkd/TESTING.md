# Guia de Testes do IdiomarkD

Abordagem abrangente de testes para a implementação do IdiomarkD (Idiomark para Desenvolvedores).

## Estratégia de testes

### Testes unitários

**Localização**: `packages/core/src/__tests__/`

| Suíte de Testes | Propósito | Status |
|-----------|---------|--------|
| migration-idiomarkd.test.ts | Compatibilidade retroativa Idiomark → IdiomarkD | ✅ |
| extraction-idiomarkd.test.ts | Análise comportamental a partir de amostras de código | ✅ |
| integration-idiomarkd.test.ts | Integração agnóstica de plataforma | ✅ |
| scenarios-idiomarkd.test.ts | Validação de cenários comportamentais | ✅ |

### Executando os testes

```bash
# Executa todos os testes
npm test

# Executa uma suíte específica
npm test -- packages/core/src/__tests__/scenarios-idiomarkd.test.ts

# Executa com cobertura
npm run test:coverage
```

## Testes de integração

### Testes da API HTTP

O servidor da API do IdiomarkD roda na porta 4000.

```bash
# Inicia o servidor
cd packages/idiomarkd-api
pnpm dev
```

**Verificação de integridade:**

```bash
curl http://localhost:4000/health
# Esperado: {"status":"ok","service":"idiomarkd-api","version":"1.0.0","timestamp":"..."}
```

**Endpoint Analyze:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":[{"filePath":"test.ts","content":"const x = 1","language":"typescript"}]}'
```

**Resposta esperada:**

- Status: 200
- Corpo contém `behavioral`, `confidence`, `sampleCount`, `meta`

**Casos de erro:**

```bash
# code_samples ausente
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{}'
# Esperado: {"error":"code_samples array required","statusCode":400}

# Amostras demais
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":['$(seq 1 101 | xargs -I{} echo '{"filePath":"test{}.ts","content":"x"}' | tr '\n' ',')']}'
# Esperado: {"error":"max 100 samples per request","statusCode":400}
```

### Testes do Playground Web

1. Inicie todos os serviços:
   ```bash
   # Terminal 1: aplicação web
   cd web && pnpm dev

   # Terminal 2: API do IdiomarkD
   cd packages/idiomarkd-api && pnpm dev
   ```

2. Acesse [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. Casos de teste:
   - [ ] Entrada vazia mostra erro de validação
   - [ ] Arquivo único analisa corretamente
   - [ ] Múltiplos arquivos funcionam
   - [ ] Resultados exibem em todas as abas
   - [ ] Botão de export funciona
   - [ ] Estados de carregamento aparecem corretamente

### Checklist de testes manuais

#### 1. Extração de amostras de código

- [ ] Extrair de repositório público
- [ ] Extrair de repositório privado
- [ ] Extrair com tamanho de amostra personalizado
- [ ] Extrair com extensões de arquivo específicas
- [ ] Extrair excluindo arquivos de teste
- [ ] Verificar tratamento de erro para repositórios ausentes

#### 2. Análise comportamental

- [ ] Verificar detecção de estilo cognitivo
- [ ] Conferir cálculo da estrutura de código
- [ ] Validar extração de convenções de nomenclatura
- [ ] Revisar padrões de tratamento de erro
- [ ] Analisar abordagem de testes
- [ ] Conferir estilo de revisão de código

#### 3. Validação do perfil

- [ ] Validar contra o schema do IdiomarkD
- [ ] Conferir presença dos campos obrigatórios
- [ ] Verificar pontuações de confiança entre 0 e 1
- [ ] Conferir se os valores de enum são válidos
- [ ] Validar completude da camada comportamental

#### 4. Integrações com editores

- [ ] **VS Code**: Carregar perfil, conferir barra de status, aplicar transformação
- [ ] **Cursor**: Carregar perfil, verificar injeção de prompt
- [ ] **Copilot**: Conferir injeção de configuração (API limitada)

## Testes de cenário

### Estilos cognitivos

| Estilo | Código esperado | Caso de teste |
|--------|--------------|----------|
| iterative_refinement | Loops com refinamento gradual | ✅ |
| divide_conquer | Funções modulares | ✅ |
| mvp_first | Implementação simples primeiro | ✅ |
| spike_first | Protótipos experimentais | ⏳ |

### Estruturas de código

| Preferência | Padrão esperado | Caso de teste |
|-----------|----------------|----------|
| Alta funcional (0.7+) | `.map()`, `.filter()` | ✅ |
| Baixa funcional (0.3-) | Laços for | ✅ |
| Funções curtas (`<20`) | Funções de propósito único | ✅ |

### Convenções de nomenclatura

| Convenção | Variáveis | Tipos | Constantes |
|-----------|----------|-------|----------|
| camelCase | `userName` | `UserService` | `MAX_RETRIES` | ✅ |
| PascalCase | `UserName` | `UserService` | `MaxRetries` | ⏳ |
| UPPER_SNAKE | `USER_NAME` | `USER_SERVICE` | `MAX_RETRIES` | ⏳ |

### Tratamento de erros

| Filosofia | Padrão | Caso de teste |
|-----------|---------|----------|
| graceful_degradation | try-catch com retornos | ✅ |
| fail_fast | Validação precoce com throws | ✅ |
| defensive | Verificações de nulo em todo lugar | ⏳ |

### Abordagens de teste

| Temperamento | Padrão esperado | Caso de teste |
|------------|----------------|----------|
| pragmatic_not_zealous | Testes do caminho principal | ✅ |
| tdd_zealot | Cobertura total com mocks | ✅ |
| exploratory | Testes durante o desenvolvimento | ⏳ |

## Critérios de validação

### Teste bem-sucedido

- ✅ Todos os testes passam
- ✅ Pontuações de confiança são razoáveis (> 0.5)
- ✅ Dimensões comportamentais batem com a inspeção manual
- ✅ Perfil valida sem erros

### Requer investigação

- ⚠️ Baixa confiança (`< 0.5`)
- ⚠️ Padrões inconsistentes entre amostras
- ⚠️ Falhas de teste com perfis válidos

## Validação com desenvolvedores reais

### Preparação

1. **Criar plano de testes**
   - Definir cenários de teste
   - Preparar repositórios de teste
   - Estabelecer critérios de sucesso

2. **Recrutar testadores**
   - Alvo de 3 a 5 desenvolvedores
   - Variar níveis de experiência
   - Incluir especialidades diferentes

3. **Gerar perfis iniciais**
   - Extrair de código público
   - Criar arquivos IdiomarkD
   - Documentar os níveis de confiança

4. **Conduzir o estudo**
   - Período de testes de 2 semanas
   - Mecanismo de feedback diário
   - Check-ins semanais

5. **Analisar resultados**
   - Comparar gerado vs. esperado
   - Coletar feedback qualitativo
   - Documentar discrepâncias

### Métricas de sucesso

- ✅ Código gerado "parece meu" > 80%
- ✅ Preferências comportamentais precisas > 70%
- ✅ Usariam em produção > 60%
- ✅ Satisfação geral > 3.5/5

## Acompanhamento de problemas

Documente os problemas encontrados durante os testes:

| Problema | Severidade | Descrição | Resolução |
|-------|----------|-------------|----------|
| Baixa confiança | Alta | Amostras insuficientes | Aumentar tamanho da amostra |
| Padrões incorretos | Média | Erro de análise | Conferir algoritmo |
| Erros de validação | Baixa | Divergência de schema | Atualizar validador |
| Desempenho | Alta | Extração lenta | Otimizar AST |

## Dados de teste

### Repositórios de exemplo

Use para testes:

**Repos públicos**:
- https://github.com/torvalds/linux - C, tamanho moderado
- https://github.com/torvalds/typescript - TypeScript, grande
- https://github.com/vitejs/vite - Padrões modernos
- https://github.com/facebook/react - Framework popular

**Conta de teste**:
- Crie uma conta GitHub dedicada para testes
- Use repos de teste para evitar conflitos

## Integração contínua

Adicione ao pipeline de CI/CD:

```yaml
# .github/workflows/test-idiomarkd.yml
name: Test IdiomarkD
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm test
```
