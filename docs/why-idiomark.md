---
sidebar_position: 2
title: Why Idiomark
description: Why AI needs a portable personality format
---

# Why Idiomark

## The Problem

AI models generate generic responses by default. Whether you use GPT-4, Claude, or an open-source model, the output reads like the same corporate assistant. Your voice — how you hedge, joke, structure arguments, and choose words — is lost.

Prompt engineering helps, but it's manual, per-conversation, and provider-specific. What's missing is a **durable, portable personality profile** the AI can actually read.

## The Idea

Idiomark is a file format — a single `.idiomark` JSON document that captures how a person speaks and thinks:

- Voice and tone
- Communication patterns (sentence length, emoji usage, punctuation)
- Domain knowledge and expertise
- Values and beliefs
- Cognitive and communication style (V2 experimental dimensions)

Because it's a file, not a service:

- **You own it** — no account, no platform lock-in
- **It's portable** — take it to any AI system that accepts system prompts
- **It's inspectable** — human-readable JSON you can edit and version
- **It's extensible** — V2 experimental dimensions run alongside V1 without breaking readers

## Why Not Just Prompts?

| Aspect          | Prompt Engineering  | Idiomark                       |
| --------------- | ------------------- | ------------------------------ |
| **Method**      | Manual instructions | Structured characterization    |
| **Consistency** | Varies by model     | Model-agnostic                 |
| **Portability** | Provider-specific   | One file, many systems         |
| **Reusability** | Rewrite per task    | Extract once, apply everywhere |
| **Fidelity**    | Subjective          | Quantified dimensions          |

## Privacy-First

Idiomark is local-first by design:

- Extraction runs on your machine from text samples you provide
- The `.idiomark` file lives wherever you put it
- Nothing is uploaded anywhere unless you point an inference engine at a provider yourself

## Summary

Idiomark gives AI a standardized way to sound like you — a portable personality file, an engine to apply it, and tooling (CLI, SDK, MCP server) to work with it. Open format, open source, no lock-in.
