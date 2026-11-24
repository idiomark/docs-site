# Extensión de navegador de Idiomark

Inyecta perfiles de personalidad directamente en ChatGPT, Claude y otros asistentes de IA.

## Resumen {#overview}

La extensión de navegador de Idiomark lleva la inyección de personalidad a tus plataformas de chat con IA favoritas. Con un solo clic, puedes transformar las respuestas genéricas de la IA en conversaciones personalizadas que se ajusten a tu voz o a tu marca.

## Características

| Característica | Descripción |
|----------|-------------|
| **Soporte multiplataforma** | Funciona con ChatGPT (chat.openai.com, chatgpt.com), Claude (claude.ai) y Perplexity (perplexity.ai) |
| **Inyección de personalidad** | Inyecta perfiles Idiomark vía system prompt e intercepción de API |
| **Gestión de perfiles** | Importa, almacena y cambia entre múltiples perfiles de personalidad |
| **Indicadores visuales** | Ver qué personalidad está activa en la página |
| **Activación con un clic** | Simplemente haz clic en un perfil para inyectarlo en tu conversación |
| **Editor de perfiles UI** | Crea personalidades a medida con controles y deslizadores en tiempo real |
| **Selector de emojis** | Elige avatares de personalidad entre más de 80 emojis en 10 categorías |
| **Dominios de conocimiento** | Selecciona áreas de experiencia entre más de 70 dominios |
| **Editor de valores** | Establece valores de personalidad con ponderación de sentimiento |
| **Vista previa en vivo** | Ver los system prompts generados en tiempo real |

## Instalación

### Chrome / Edge / Brave

1. Compila la extensión:
```bash
cd packages/browser-extension
pnpm install
pnpm run build
```

2. Carga la extensión:
   - Ve a `chrome://extensions/`
   - Activa el **Modo de desarrollador** (interruptor arriba a la derecha)
   - Haz clic en **Cargar descomprimida**
   - Selecciona la carpeta `packages/browser-extension/dist`

### Firefox

1. Compila la extensión (igual que arriba)
2. Carga la extensión:
   - Ve a `about:debugging#/runtime/this-firefox`
   - Haz clic en **Cargar complemento temporal**
   - Selecciona `packages/browser-extension/dist/manifest.json`

## Uso

### Uso básico

1. Ve a [chat.openai.com](https://chat.openai.com) o [claude.ai](https://claude.ai)
2. Haz clic en el icono de la extensión Idiomark en la barra de herramientas de tu navegador
3. Selecciona un perfil de personalidad de la lista
4. Aparecerá un indicador de color en la esquina superior derecha mostrando la personalidad activa
5. Empieza a chatear - ¡la IA responderá con la personalidad inyectada!

### Importar perfiles

Puedes importar cualquier archivo `.idiomark`:

1. Haz clic en el icono de la extensión para abrir la ventana emergente
2. Haz clic en **Import .idiomark File** abajo
3. Selecciona un archivo `.idiomark` o `.idiomark.json` de tu ordenador
4. El perfil aparece en tu lista y está listo para usarse

### Perfiles de ejemplo

La extensión viene con dos personalidades de demostración:

1. **Sarcastic Developer**
   - Sarcasmo alto (90%), formalidad baja
   - Usa humor de programación y cinismo moderado
   - Perfecto para: Discusiones técnicas, revisiones de código

2. **Enthusiastic Mentor**
   - Entusiasmo alto (95%), muy animador
   - Usa muchos emojis y refuerzo positivo
   - Perfecto para: Aprender, motivación, enseñar

## Cómo funciona

### Métodos de inyección

La extensión usa diferentes estrategias de inyección según la plataforma:

#### ChatGPT (inyección de system prompt)

```
User Message → [Extension Intercepts] → Add System Message → Send to API
                                           ↓
                                    [Idiomark Personality Context]
```

1. La extensión intercepta las llamadas `fetch()` a la API de OpenAI
2. Inyecta un mensaje de sistema con todo el contexto de personalidad
3. La IA responde de forma natural con la personalidad aplicada

#### Claude (intercepción de mensajes)

```
User Message → [Extension Modifies] → Prepend Personality → Send to API
                        ↓
              [Idiomark Context + Original Message]
```

1. La extensión modifica los mensajes salientes
2. Antepone el contexto de personalidad a cada mensaje
3. La IA responde con conciencia de la personalidad

### Contexto de personalidad

El contexto inyectado incluye:

- **Voz y tono**: Tono principal, formalidad, humor, niveles de sarcasmo
- **Patrones de comunicación**: Longitud de las frases, uso de emojis, puntuación
- **Dominios de experiencia**: Qué temas conoce bien esta personalidad
- **Valores centrales**: Qué le importa a esta personalidad
- **Base de conocimiento**: Términos frecuentes, temas y conocimiento especializado

## Desarrollo

### Estructura del proyecto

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

### Compilación

```bash
# Compilación de desarrollo (modo watch)
pnpm run dev

# Compilación de producción
pnpm run build
```

El proceso de compilación:
1. Vite empaqueta todos los archivos TypeScript
2. Copia `src/manifest.json` a `dist/`
3. Mueve `dist/src/popup.html` a `dist/popup.html`
4. Copia el CSS y otros recursos a sus ubicaciones correctas

### Compilación

```bash
# Compilación de desarrollo (modo watch)
pnpm run dev

# Compilación de producción
pnpm run build
```

### Pruebas

1. Compila la extensión: `pnpm run build`
2. Cárgala en tu navegador (ver Instalación arriba)
3. Ve a una plataforma soportada (ChatGPT o Claude)
4. Abre la consola del navegador (F12) para ver los logs de depuración con el prefijo `[Idiomark]`
5. Prueba a inyectar distintos perfiles y observa las respuestas

## Resolución de problemas {#troubleshooting}

### La extensión no carga
- Asegúrate de haber ejecutado antes `pnpm run build`
- Comprueba que la carpeta `dist` existe y contiene todos los archivos
- Verifica que estás cargando la carpeta correcta

### La inyección no funciona
- Refresca la página tras seleccionar un perfil
- Revisa la consola del navegador en busca de errores (F12)
- Verifica que estás en un dominio soportado:
  - `chat.openai.com` / `chatgpt.com`
  - `claude.ai`

### El indicador de perfil no aparece
- Puede que el content script no se haya cargado
- Prueba a refrescar la página
- Comprueba que la extensión tiene permiso para el sitio

### La personalidad no se aplica a las respuestas
- La API puede haber cambiado (la extensión funciona interceptando llamadas a la API)
- Prueba a iniciar una conversación nueva
- Revisa la consola en busca de logs `[Idiomark]` que muestren una inyección exitosa

## Privacidad y seguridad {#privacy--security}

- **Local primero**: Todos los perfiles se almacenan localmente en el almacenamiento de tu navegador
- **Sin telemetría**: La extensión no envía datos a servidores externos
- **Alcance de permisos**: Solo solicita permiso para las URLs de las plataformas de IA
- **Código abierto**: El código es totalmente auditable en [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)

## Editor de perfiles

La extensión de navegador incluye un Editor de perfiles con todas las funciones para crear personalidades a medida:

### Crear un perfil

1. Haz clic en el icono de la extensión
2. Haz clic en el botón "+" junto a "Select Personality"
3. Se abre el modal del Editor de perfiles con una interfaz de pestañas:

### Pestaña Voice
- **Tono principal**: Deslizador Profesional vs Casual
- **Formalidad**: Cuán formal/cortés ser (0-100%)
- **Humor**: Cuánto humor usar (0-100%)
- **Sarcasmo**: Nivel de sarcasmo (0-100%)
- **Entusiasmo**: Nivel de energía (0-100%)
- **Directividad**: Cuán directo vs indirecto (0-100%)

### Pestaña Patterns
- **Frecuencia de emojis**: Con qué frecuencia usar emojis (0-100%)
- **Longitud de las frases**: Frases cortas vs largas (0-100%)
- **Puntuación**: Puntuación mínima vs expresiva (0-100%)

### Pestaña Knowledge
Selecciona dominios de experiencia entre más de 70 opciones en categorías:
- Tecnología (software-dev, web-dev, devops, ciberseguridad, etc.)
- Negocios (gestión, marketing, ventas, finanzas, etc.)
- Creatividad (diseño, fotografía, producción musical, etc.)
- Y 9 categorías más

### Pestaña Values
Establece valores de personalidad con ponderación de sentimiento:
- Selecciona valores (crecimiento, honestidad, creatividad, etc.)
- Elige el sentimiento: negativo (-1), neutro (0) o positivo (+1)
- Ejemplos:
  - "Honesty" (+1): Valora la verdad y la transparencia
  - "Privacy" (+1): Protege la información personal
  - "Growth" (0): Postura neutral sobre la superación personal

### Pestaña Preview
- Ver el system prompt generado en tiempo real
- Cambiar entre los formatos de ChatGPT, Claude y Perplexity
- Ajusta los deslizadores y verás las actualizaciones al instante

## Hoja de ruta {#roadmap}

- [ ] Soporte para más plataformas de IA (Copilot, Gemini, etc.)
- [ ] Compartir perfiles y exportarlos a archivos .idiomark
- [ ] Importar perfiles desde Idiomark.cloud
- [ ] Panel de análisis de uso
- [ ] Instrucciones personalizadas por perfil
- [ ] Iconos de la extensión (crear src/icons/*.png)

## Contribuir

¡Aceptamos contribuciones! Consulta:
- [CONTRIBUTING.md](/contributing) - Pautas generales de contribución
- [README de la extensión de navegador](https://github.com/idiomark/idiomarkengine/tree/main/packages/browser-extension) - Detalles técnicos

## Licencia

BUSL 1.1 © 2025 Idiomark Contributors
