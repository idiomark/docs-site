import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHero() {
  const idiomarkExample = `{
  "idiomark": "1.0.0",
  "id": "idiomark_your_name",
  "created": "2026-11-25T00:00:00Z",
  "updated": "2026-11-25T00:00:00Z",
  "metadata": {
    "entity": { "name": "Your Name", "type": "human",
      "sources": ["github", "email"] },
    "extraction": { "date": "2026-11-25T00:00:00Z",
      "sample_size": 1200,
      "timeframe": { "from": "2026-08-25T00:00:00Z",
        "to": "2026-11-25T00:00:00Z" } }
  },
  "personality": {
    "voice": { "tone": { "primary": "casual",
      "secondary": "humorous", "confidence": 0.87 },
      "formality": 0.3, "humor": 0.6, "sarcasm": 0.4,
      "enthusiasm": 0.5, "directness": 0.85 },
    "patterns": {
      "sentence_length": { "mean": 9.4, "stddev": 4.1 },
      "emoji_usage": { "frequency": "low",
        "top_emojis": [] },
      "punctuation": { "exclamation_frequency": 0.05,
        "question_frequency": 0.08,
        "ellipsis_usage": "none" } },
    "domains": [],
    "values": [{ "name": "candor", "sentiment": "positive",
      "confidence": 0.91 }],
    "knowledge": { "frequent_terms": [],
      "topics": { "primary": ["engineering"] } }
  }
}`;

  const cliExample = `# Extract a profile from your own writing
idiomark extract text --input samples/ -o me.idiomark.json

# Chat with your own profile
idiomark chat me.idiomark.json

# Or use the SDK
import { Idiomark } from '@idiomark/core'`;

  return (
    <header className={styles.hero}>
      <div className={styles.heroContainer}>
        {/* Left: Clear Value Prop */}
        <div className={styles.heroContent}>
          <div className={styles.heroTagline}>
            <span className={styles.heroTag}>v1.0 Stable</span>
            <span className={styles.heroDivider}>·</span>
            <span className={styles.heroTag}>MIT License</span>
          </div>

          <Heading as="h1" className={styles.heroTitle}>
            Portable Personality
            <br />
            <span className={styles.heroAccent}>Profiles for AI</span>
          </Heading>

          <p className={styles.heroDescription}>
            Extract your voice from your own writing. Generate a single <code>.idiomark</code> file
            that works with any AI system—consistent, portable, yours forever.
          </p>

          <div className={styles.heroCTA}>
            <Link
              className={clsx('button', styles.heroButton)}
              to="/quickstart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
              Quick Start
            </Link>
          </div>
        </div>

        {/* Right: The Artifact - Code as Hero */}
        <div className={styles.heroArtifact}>
          <div className={styles.artifactHeader}>
            <div className={styles.artifactDots}>
              <span className={clsx(styles.artifactDot, styles.dotRed)}></span>
              <span className={clsx(styles.artifactDot, styles.dotYellow)}></span>
              <span className={clsx(styles.artifactDot, styles.dotGreen)}></span>
            </div>
            <div className={styles.artifactMeta}>
              <span className={styles.artifactLabel}>ARTIFACT</span>
              <span className={styles.artifactFile}>me.idiomark.json</span>
            </div>
          </div>
          <div className={styles.artifactBody}>
            <pre className={styles.artifactCode}>
              <code>{idiomarkExample}</code>
            </pre>
          </div>
          <div className={styles.artifactFooter}>
            <span className={styles.artifactStamp}>◆ FORMAT: IDIOMARK V1</span>
          </div>
        </div>
      </div>

      {/* CLI Strip */}
      <div className={styles.cliStrip}>
        <div className={styles.cliContainer}>
          <div className={styles.cliHeader}>
            <span className={styles.cliPrompt}>$</span>
            <span className={styles.cliTitle}>terminal</span>
          </div>
          <pre className={styles.cliCode}>
            <code>{cliExample}</code>
          </pre>
        </div>
      </div>
    </header>
  );
}

function Stat({ number, label }) {
  return (
    <div className={styles.stat}>
      <div className={styles.statNumber}>{number}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

function StatSection() {
  return (
    <section className={styles.statsSection}>
      <div className="container">
        <div style={{display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap'}}>
          <Stat number="15" label="CLI Commands" />
          <Stat number="100%" label="TypeScript" />
          <Stat number="V1+V2" label="Stable + Beta" />
          <Stat number="MIT" label="Open Source" />
        </div>
      </div>
    </section>
  );
}

function WhyIdiomark() {
  return (
    <section className={styles.whySection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <span>Why Idiomark?</span>
        </div>

        <div className="row">
          <div className="col col--6">
            <div className={styles.whyCard}>
              <h3>The Problem</h3>
              <p>
                AI models generate generic responses by default. Every interaction feels the same.
                There's no standard way to capture, share, or reuse personality across systems.
                Your digital voice gets lost in the noise.
              </p>
            </div>
          </div>
          <div className="col col--6">
            <div className={styles.whyCard}>
              <h3>The Solution</h3>
              <p>
                Idiomark provides a standardized JSON format for personality profiles that works
                across any AI system. Extract once, use everywhere—with consistent, recognizable results.
                Your voice, portable forever.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.barcode}></div>
      </div>
    </section>
  );
}

function Feature({title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.feature}>
        <div className="text--center padding-horiz--md">
          <Heading as="h3">{title}</Heading>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <span>Capabilities</span>
        </div>

        <div className="row">
          <Feature
            title="Extract Personality"
            description="Capture voice, tone, patterns, and domain knowledge from your own writing with a single CLI command."
          />
          <Feature
            title="Portable Profiles"
            description="Idiomark files work across any AI system. Consistent responses, every time, everywhere."
          />
          <Feature
            title="Nuanced Control"
            description="Fine-grained personality dimensions from voice and tone to Big Five traits."
          />
        </div>

        <div className="row" style={{marginTop: '1.5rem'}}>
          <Feature
            title="MCP Server"
            description="Expose profiles to AI agents over the Model Context Protocol with @idiomark/mcp."
          />
          <Feature
            title="V2 Experimental"
            description="Big Five traits, linguistic markers, cognitive patterns—features graduate to stable when proven."
          />
          <Feature
            title="CLI & SDK"
            description="Command-line tools for rapid iteration, plus a fully-typed TypeScript SDK."
          />
        </div>
      </div>
    </section>
  );
}

const PACKAGES = [
  {idx: '01', name: '@idiomark/core', desc: 'Schema, loader, reader, validator, generator'},
  {idx: '02', name: '@idiomark/sdk', desc: 'High-level API for consuming profiles'},
  {idx: '03', name: '@idiomark/cli', desc: 'idiomark command-line tool'},
  {idx: '04', name: '@idiomark/inference', desc: 'Apply a profile to AI responses'},
  {idx: '05', name: '@idiomark/mcp', desc: 'MCP server exposing profiles to agents'},
  {idx: '06', name: '@idiomark/projectors', desc: 'Project a profile onto tasks'},
];

function PackagesSection() {
  return (
    <section className={styles.packagesSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <span>The Toolkit</span>
        </div>

        <h2 className={styles.sectionTitle}>Six packages. One standard.</h2>

        <ul className={styles.pkgTable}>
          {PACKAGES.map((pkg) => (
            <li key={pkg.idx} className={styles.pkgRow}>
              <Link
                className={styles.pkgLink}
                href={`https://github.com/idiomark/idiomark/tree/main/packages/${pkg.name.replace('@idiomark/', '')}`}>
                <span className={clsx(styles.pkgIdx, 'mono')}>{pkg.idx}</span>
                <span className={styles.pkgName}>{pkg.name}</span>
                <span className={styles.pkgDesc}>{pkg.desc}</span>
                <span className={clsx(styles.pkgArrow, 'mono')}>↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SpecSection() {
  return (
    <section className={styles.specSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <span>Specification</span>
        </div>

        <h2 className={styles.sectionTitle}>Open and versioned.</h2>

        <p className={styles.specBody}>
          MIT licensed. The stable core schema lives in{' '}
          <Link href="https://github.com/idiomark/idiomark/tree/main/spec/v1">
            <code>spec/v1</code>
          </Link>
          ; draft v2 — Big Five, linguistic markers, cognitive patterns — develops openly in{' '}
          <Link href="https://github.com/idiomark/idiomark/tree/main/spec/v2">
            <code>spec/v2</code>
          </Link>
          .
        </p>

        <div className={styles.statusRow}>
          <span className={clsx(styles.chip, styles.chipStable, 'mono')}>v1 · stable</span>
          <span className={clsx(styles.chip, styles.chipDraft, 'mono')}>v2 · draft</span>
          <span className={clsx(styles.chip, styles.chipLicense, 'mono')}>MIT</span>
        </div>
      </div>
    </section>
  );
}

function CodeExample() {
  const tsCode = `import { IdiomarkReader } from '@idiomark/core'

const reader = await IdiomarkReader.fromFile('./profile.idiomark.json')

const response = await reader.respond(
  "What's your take on TypeScript?"
)

console.log(response.content)`;

  const bashCode = `# Install CLI
npm install -g @idiomark/cli

# Extract a profile from your own writing
idiomark extract text --input samples/ -o me.idiomark.json

# Chat with your personality
idiomark chat me.idiomark.json`;

  return (
    <section className={styles.codeSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <span>Artifact Preview</span>
        </div>

        <div className="row">
          <div className="col col--6">
            <h3 style={{
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'rgba(139, 145, 154, 0.8)',
              marginBottom: '1rem'
            }}>CLI</h3>
            <div className={styles.codeCard}>
              <div className={styles.codeCardHeader}>
                <div className={styles.codeCardDots}>
                  <div className={clsx(styles.codeCardDot, styles.codeCardDotRed)}></div>
                  <div className={clsx(styles.codeCardDot, styles.codeCardDotYellow)}></div>
                  <div className={clsx(styles.codeCardDot, styles.codeCardDotGreen)}></div>
                </div>
                <span className={styles.codeCardTitle}>terminal</span>
              </div>
              <div className={styles.codeCardContent}>
                <pre><code>{bashCode}</code></pre>
              </div>
            </div>
          </div>
          <div className="col col--6">
            <h3 style={{
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'rgba(139, 145, 154, 0.8)',
              marginBottom: '1rem'
            }}>SDK</h3>
            <div className={styles.codeCard}>
              <div className={styles.codeCardHeader}>
                <div className={styles.codeCardDots}>
                  <div className={clsx(styles.codeCardDot, styles.codeCardDotRed)}></div>
                  <div className={clsx(styles.codeCardDot, styles.codeCardDotYellow)}></div>
                  <div className={clsx(styles.codeCardDot, styles.codeCardDotGreen)}></div>
                </div>
                <div className={styles.codeCardMeta}>
                  <span>Format: Idiomark v1</span>
                  <span>v1.0.0</span>
                </div>
              </div>
              <div className={styles.codeCardContent}>
                <pre><code>{tsCode}</code></pre>
              </div>
            </div>
          </div>
        </div>

        <div style={{textAlign: 'center', marginTop: '2rem'}}>
          <Link
            className="button button--secondary button--lg"
            to="/quickstart">
            Full Documentation
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className={styles.ctaSection}>
      <div className="container" style={{ position: 'relative' }}>
        <h2>Make AI Sound Like You</h2>
        <p>
          One portable file. Every model. Still you.
        </p>
        <Link
          className="button button--primary button--lg"
          to="/quickstart">
          Get Started
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: '0.5rem' }}>
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="A standardized format for capturing, storing, and consuming human personality traits for AI generation.">
      <HomepageHero />
      <main style={{width: '100%'}}>
        <StatSection />
        <WhyIdiomark />
        <HomepageFeatures />
        <PackagesSection />
        <SpecSection />
        <CodeExample />
        <CTASection />
      </main>
    </Layout>
  );
}
