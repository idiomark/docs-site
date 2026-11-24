# Referencia rápida de contribución comunitaria de adaptadores

Esta es una guía de referencia rápida para contribuir adaptadores a Idiomark. Para información detallada, consulta la documentación completa.

## Inicio rápido (5 minutos)

```bash
# 1. Elige un adaptador de bounties.yaml
cat bounties.yaml | grep -A 5 "name: reddit"

# 2. Reclámalo (comenta en el issue de GitHub o usa la CLI)
pnpm tsx scripts/bounty.ts claim reddit @yourusername

# 3. Genera el scaffolding del adaptador
pnpm cli generate adapter

# 4. Implementa, prueba y valida
cd packages/adapters/reddit
pnpm test
pnpm build
pnpm tsx ../../scripts/validate-adapter.ts reddit

# 5. Envía el PR
git checkout -b adapter/reddit
git add .
git commit -m "feat: add Reddit adapter"
git push origin adapter/reddit
# Luego crea el PR usando la plantilla de adaptadores
```

## Comandos esenciales

```bash
# Gestión de bounties
pnpm tsx scripts/bounty.ts list                      # Listar todos los bounties
pnpm tsx scripts/bounty.ts claim <platform> <user>   # Reclamar un bounty
pnpm tsx scripts/bounty.ts complete <platform>       # Marcar como completo
pnpm tsx scripts/bounty.ts stats                     # Mostrar estadísticas

# Desarrollo de adaptadores
pnpm cli generate adapter                            # Generar scaffolding
pnpm test --filter @idiomark/adapter-<name>               # Ejecutar pruebas
pnpm build --filter @idiomark/adapter-<name>              # Compilar
pnpm typecheck --filter @idiomark/adapter-<name>          # Comprobar tipos
pnpm lint --filter @idiomark/adapter-<name>               # Lint

# Validación
pnpm tsx scripts/validate-adapter.ts <name>          # Validar el adaptador
```

## Lista de verificación de calidad

Antes de enviar, verifica:

- [ ] Implementa la interfaz `PlatformAdapter`
- [ ] Todos los tipos definidos en `types.ts`
- [ ] Límite de peticiones implementado
- [ ] Manejo de errores para 401, 429, 5xx
- [ ] Cobertura de pruebas >80%
- [ ] README con ejemplos
- [ ] Sin credenciales incrustadas en el código
- [ ] Compila sin avisos

## Ubicaciones de archivos

```
E:/dev/projects/idiomark/
├── docs/
│   ├── contributing-adapters.md    # Guía completa de contribución
│   ├── adapter-quality.md          # Estándares de calidad
│   └── adapters-guide.md           # Detalles de implementación
├── bounties.yaml                   # Bounties disponibles
├── HALL_OF_FAME.md                 # Principales contribuidores
├── contributing.md                 # Guía general de contribución
├── packages/adapters/
│   ├── github/                     # Adaptador de ejemplo
│   ├── twitter/                    # Adaptador de ejemplo
│   └── registry.json               # Registro de adaptadores
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── adapter_request.md      # Solicitar adaptador nuevo
│   ├── PULL_REQUEST_TEMPLATE/
│   │   └── adapter.md              # Plantilla de PR
│   └── workflows/
│       └── adapter-test.yml        # Pruebas de CI/CD
└── scripts/
    ├── bounty.ts                   # Gestión de bounties
    └── validate-adapter.ts         # Herramienta de validación
```

## Niveles de bounty

| Prioridad    | Bounty  | Ejemplos                        |
| ----------- | ------ | ------------------------------- |
| P0 (Alta)   | $100+  | Reddit, YouTube, Stack Overflow |
| P1 (Media)  | $50-99 | Medium, DEV.to, Bluesky         |
| P2 (Baja)   | $25-49 | Tumblr, Pinterest, Mastodon     |

## Cronograma de revisión de código

1. **Revisión inicial**: 2-3 días hábiles
2. **Atender la retroalimentación**: 1 semana
3. **Revisión final**: 2-3 días hábiles
4. **Merge**: Tras 2+ aprobaciones
5. **Pago**: Dentro de 7 días

## Obtener ayuda {#getting-help}

- **Documentación**: Consulta el directorio [docs](./)
- **Issues**: Crea un issue en GitHub
- **Discussions**: Usa GitHub Discussions
- **Email**: info@idiomark.org

## Reconocimiento

Los contribuidores son reconocidos en:

- [Hall of Fame](https://idiomark.org/hall-of-fame) - Principales contribuidores
- README del adaptador - Tu nombre en el adaptador
- Badges - Para tu perfil de GitHub

---

**¿Listo para contribuir? ¡Mira [la página de Bounties](https://idiomark.org/bounties) y reclama un adaptador hoy mismo!**
