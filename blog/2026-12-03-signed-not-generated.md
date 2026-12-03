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

Feed that file to an AI system and it sounds like *you* — because it was
made from you, signed, not generated.

This blog is where we document the format, the engine, and the road to
portable identity: your voice, usable anywhere, owned by you.

We're also writing the [whitepaper](/whitepaper) — the research behind the
format. Coming soon.

Get started with the [quick start](/quickstart), or read the
[specification](/spec).
