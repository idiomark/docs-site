---
slug: signed-not-generated
title: Signed, not generated
authors: [jordan]
tags: [idiomark, launch]
image: /img/blog-signed-not-generated.png
---

AI writes well. That's the problem — it writes *the same*.

<!-- truncate -->

![Signed, not generated — cover](/img/blog-signed-not-generated.png)

Researchers found this directly: AI assistance raises the quality of an
individual piece of writing while making the body of writing as a whole
more alike (Doshi & Hauser, *Science Advances*, 2024). Generic voice isn't
a vibe; it's measurable.

Idiomark is an open format (and an MIT SDK + CLI) that captures how a
specific person speaks and thinks — tone, humor, directness, rhythm,
values — into one portable file:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    "voice": { "tone": { "primary": "direct", "secondary": "dry" },
               "directness": 0.92, "sarcasm": 0.6 }
  }
}
```

That's the v1 core: **voice** — tone, formality, humor, sarcasm; and
**patterns** — your actual sentence mechanics. Mean sentence length,
punctuation habits, emoji frequency, greetings and sign-offs. The things
a friend would recognize as you before reading your name.

Extraction is one command, from writing you already have:

```bash
idiomark extract text --input samples/ -o me.idiomark.json
```

What comes out is yours three ways. **Signed**: dated, versioned, captured
from your writing — not generated from a prompt. **Portable**: the same
file drives consistent responses in any system that reads the format,
through the CLI, the SDK, or the [MCP server](/mcp-server) that exposes
your profile to agents. **Owned**: it's a file on your disk. You can read
it, edit it, or delete it, and nobody's model trains on it by default.

Version 2, currently in draft, goes deeper — Big Five traits, linguistic
markers, cognitive patterns. Experimental dimensions graduate to stable
only when they're proven, which is why v1 stays small and honest.

If you've read this far, the deeper claim is worth stating plainly. The
relationship between people and AI systems shouldn't require you to
become generic to participate. The work is being done to be more human in
motion, in speech, in feel, in thought — and the format is how you carry
that with you. One JSON file, into any model, any chat, any agent. Still
you.

This blog is where we document the format, the engine, and the road to
portable identity: your voice, usable anywhere, owned by you.

We're also writing the [whitepaper](/whitepaper) — the research behind the
format. Coming soon.

Get started with the [quick start](/quickstart), or read the
[specification](/spec).
