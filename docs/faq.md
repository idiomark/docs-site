# Idiomark FAQ

Frequently asked questions about the Idiomark.

---

## Table of Contents

1. [General Questions](#general-questions)
2. [Technical Questions](#technical-questions)
3. [Privacy & Security](#privacy--security)
4. [Integration](#integration)
5. [Business](#business)
6. [Troubleshooting](#troubleshooting)

---

## General Questions

### What is Idiomark?

**Idiomark** is an open standard for extracting, structuring, and standardizing human personality and communication style for AI applications. It enables AI systems to communicate in a way that matches your unique voice.

Think of it as:

- **A resume, for your voice** — structured, portable characterization
- **RSS** for personality feeds — one file, many readers

### Why do I need Idiomark?

Current AI inference is commoditized. Whether you use OpenRouter, Anthropic, or open-source models, they all generate generic corporate responses by default.

Idiomark solves the **post-inference personality problem** by:

1. **Preserving your voice** - Maintain your communication style across AI interactions
2. **Brand consistency** - Ensure AI agents represent your brand correctly
3. **Personalization at scale** - Deploy your personality to multiple AI services simultaneously
4. **Portability** - Move your personality between providers without retraining

```
Without Idiomark:      You + AI Model -> Generic Corporate Response
With Idiomark:         You + Idiomark + AI Model -> "You-like" Response
```

### Is Idiomark safe?

Yes. Idiomark is designed with privacy-first principles:

- **Local-first** - Data processing happens on your machine
- **No raw storage** - Raw platform data is not permanently stored
- **User control** - You own and control your `.idiomark` file
- **Transparent** - Open source protocol, auditable by anyone
- **Right to deletion** - Delete your `.idiomark` file at any time

### Who is Idiomark for?

- **Individuals** - Preserve your personal voice in AI interactions
- **Content creators** - Maintain brand consistency across AI-generated content
- **Developers** - Add personality layers to AI applications
- **Enterprises** - Deploy consistent brand voice across customer service
- **Researchers** - Study personality patterns and communication styles

### What's the difference between Idiomark and prompt engineering?

| Aspect          | Prompt Engineering  | Idiomark                        |
| --------------- | ------------------- | -------------------------- |
| **Method**      | Manual instructions | Structured data extraction |
| **Consistency** | Varies by model     | Model-agnostic             |
| **Accuracy**    | Subjective          | Quantifiable metrics       |
| **Scalability** | Manual per-prompt   | One file, many uses        |
| **Portability** | Provider-specific   | Universal standard         |

---

## Technical Questions

### How does extraction work?

The extraction process follows two stages:

1. **Text input** - You provide writing samples (emails, chat logs, posts, documents)
2. **Analysis** - NLP processing extracts:
   - Voice dimensions (tone, formality, humor, sarcasm)
   - Communication patterns (sentence length, emoji usage)
   - Knowledge domains (topics, expertise areas)
   - Values and beliefs (sentiment on key issues)

```bash
# Single command extraction
idiomark extract text --input "your-writing-samples-here" --output me.idiomark
```

### What sources can I extract from?

Any text you can provide. Idiomark does not connect to platform accounts or APIs — you bring the writing samples, and the analyzer builds the profile from them. The more representative your samples, the better the result.

### What is the .idiomark file format?

A `.idiomark` file is a JSON document containing structured personality data:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Your Name",
      "type": "human",
      "sources": ["text-samples"]
    }
  },
  "personality": {
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.87 },
      "formality": 0.3,
      "humor": 0.8,
      "sarcasm": 0.6
    },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ]
  }
}
```

See [format.md](./format.md) for complete schema documentation.

### How much data is needed for accurate extraction?

| Minimum   | Recommended | Optimal       |
| --------- | ----------- | ------------- |
| 500 words | 2,500 words | 10,000+ words |
| ~50 posts | ~250 posts  | ~1,000+ posts |
| 1 month   | 6 months    | 12+ months    |

Less data means lower confidence scores. The protocol includes confidence metrics for all personality dimensions.

### Can I edit my .idiomark file?

Yes. `.idiomark` files are human-readable JSON. You can manually adjust values:

```json
{
  "personality": {
    "voice": {
      "humor": 0.9 // Adjusted from 0.7
    }
  }
}
```

After editing, validate with:

```bash
idiomark validate my-file.idiomark
```

### How does Idiomark handle different languages?

The current specification (v1.0.0) is primarily designed for English content. Multilingual support is planned for future versions.

For non-English content:

- Basic extraction may work but confidence will be lower
- Consider manual editing of the `.idiomark` file after extraction
- Join the discussion on multilingual support in the repo

### What AI models work with Idiomark?

Idiomark is **model-agnostic** by design. It works with any AI model that accepts system prompts or context:

| Model        | Integration Method | Tested  |
| ------------ | ------------------ | ------- |
| GPT-4        | System prompt      | Yes     |
| GPT-3.5      | System prompt      | Yes     |
| Claude 3     | System prompt      | Yes     |
| Llama 2      | Prompt prefix      | Planned |
| Mistral      | Prompt prefix      | Planned |
| Local models | Prompt injection   | Yes     |

---

## Privacy & Security

### Where does my data go?

**Nowhere you don't specify.**

- Extraction happens **locally** on your machine
- The `.idiomark` file is stored **locally** by default
- You choose where to use your personality file

### Can I delete my profile?

Yes. To completely remove your Idiomark data:

1. Delete your `.idiomark` file(s)
2. Clear any cached data in `~/.idiomark/`

```bash
# Remove all Idiomark data
rm -rf ~/.idiomark/
rm my-profile.idiomark
```

### Is my .idiomark file encrypted?

By default, `.idiomark` files are plain JSON for readability and portability. For sensitive applications:

- Encrypt at rest using your preferred method
- Use environment variables for API keys
- Never commit `.idiomark` files to public repos

Future versions may include built-in encryption support.

### Can someone else use my .idiomark file?

Your `.idiomark` file represents your public personality. If shared, others could generate content in your voice.

**Best practices:**

- Treat `.idiomark` files like public social media profiles
- Don't include sensitive information in metadata
- Consider watermarking or signature verification for commercial use

---

## Integration

### How do I use Idiomark with AI models?

#### CLI Method

```bash
idiomark serve me.idiomark --port 3000

# In another terminal
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'
```

#### SDK Method (JavaScript)

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient({
  apiKey: process.env.OPENAI_API_KEY,
});

const result = await client.generate({
  message: "Explain React to a beginner",
  personality: require("./me.idiomark"),
});

console.log(result.response);
```

### Does Idiomark provide an API?

Yes. The CLI can start a **local inference server** that exposes REST endpoints:

```bash
idiomark serve me.idiomark --port 3000
```

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, world!"}'
```

For agents, there is also an MCP server ([mcp-server.md](./mcp-server.md)).

See [sdk.md](./sdk.md) for complete API documentation.

### Can I use Idiomark with existing prompts?

Yes. Idiomark works as a **system prompt overlay**:

```typescript
// Your existing prompt
const systemPrompt = "You are a helpful coding assistant.";

// Idiomark-enhanced
const idiomarkPrompt = generateIdiomarkPrompt(myIdiomarkFile);
const combinedPrompt = `${systemPrompt}\n\n${idiomarkPrompt}`;
```

The Idiomark personality augments rather than replaces your instructions.

### How do I integrate Idiomark into my application?

1. **CLI** - Use the `idiomark serve` command for local development
2. **SDK** - Install `@idiomark/sdk` (JavaScript)
3. **MCP** - Use `@idiomark/mcp` to expose the personality to agents (see [mcp-server.md](./mcp-server.md))
4. **Custom** - Implement the protocol directly (see [spec.md](spec.md))

### Does Idiomark work with agents?

Yes. The [`@idiomark/mcp`](./mcp-server.md) package runs an MCP server so assistants like Claude can read a personality's voice, values, and domains — or generate fully in-character responses.

### Can I combine multiple personalities?

Yes. The CLI includes a `merge` command for combining `.idiomark` files — see the [CLI Reference](./cli.md).

---

## Business

### Is Idiomark free?

The **protocol** is free and open source (MIT license).

| Component           | Pricing |
| ------------------- | ------- |
| CLI tool            | Free    |
| Protocol spec       | Free    |
| SDK                 | Free    |
| Inference engine    | Free    |
| MCP server          | Free    |

### Can I use Idiomark commercially?

Yes. The protocol is licensed under MIT, which permits commercial use:

- Build products on top of Idiomark
- Resell Idiomark-powered services
- Create proprietary extensions
- No attribution required (but appreciated)

### What about the other Idiomark?

Yes, we know about the other one. We're going to own the acronym.

Search for "Idiomark protocol" in 6 months. Guess what comes up first?

### What's the business model?

The format, spec, and tooling are open source. Sustainable development follows the open-protocol playbook: community adoption first, ecosystem growth second.

### Can I contribute?

Yes. See [contributing.md](./contributing.md) for guidelines.

Areas needing contribution:

- Documentation improvements
- Bug reports and fixes
- Core analysis improvements

---

## Troubleshooting

### "idiomark: command not found"

**Cause:** CLI not installed or not in PATH

**Solutions:**

```bash
# Reinstall globally
npm install -g @idiomark/cli

# Or use npx (no install needed)
npx @idiomark/cli --help

# Verify installation
which idiomark  # Unix/Linux/Mac
where idiomark  # Windows
```

### "Cannot find module '@idiomark/core'"

**Cause:** Workspace linking issue in monorepo

**Solutions:**

```bash
# From project root
pnpm install

# Rebuild all packages
pnpm build

# Verify links
pnpm --filter @idiomark/cli exec idiomark --version
```

### "Validation failed: confidence out of range"

**Cause:** Manual editing introduced invalid values

**Solutions:**

- All 0-1 scores must be between 0.0 and 1.0
- Confidence scores must be 0.0 to 1.0
- Run `idiomark validate --strict` for detailed errors

### "Personality output doesn't match my voice"

**Cause:** Insufficient data or analysis limitations

**Solutions:**

```bash
# Increase sample size and provide more representative writing samples
idiomark extract text --input "more-samples" --sample-size 5000 --output me.idiomark

# Manually adjust the .idiomark file
# Edit the personality.voice section and re-validate
```

### "Server won't start on port 3000"

**Cause:** Port already in use

**Solutions:**

```bash
# Use different port
idiomark serve me.idiomark --port 3001

# Or kill existing process
lsof -ti:3000 | xargs kill -9  # Unix/Linux/Mac
netstat -ano | findstr :3000   # Windows
```

### Getting more help

- Check the [GitHub Issues](https://github.com/idiomark/idiomark/issues)
- Join the Discord (coming soon)
- Read the [full specification](./spec.md)
- Review [CLI Reference](./cli.md) and [SDK Guide](./sdk.md)

---

Still have questions? [Open an issue](https://github.com/idiomark/idiomark/issues/new) or start a discussion.
