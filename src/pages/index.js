import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

/* Signed Edition homepage — artist handoff 2026-12-03 (plates 09–12).
   System: kill the card, keep the index. Hairlines not walls. One gold dot. */

function K({ children }) {
  return <span className={styles.codeK}>{children}</span>;
}

function S({ children }) {
  return <span className={styles.codeS}>{children}</span>;
}

function HomepageHero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroField} />
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <div className={styles.kicker}>The personality format, made of you</div>
          <h1 className={styles.heroH1}>
            Portable
            <br />
            Personality
            <br />
            for People<span className={styles.heroDot}>.</span>
          </h1>
          <p className={styles.heroLead}>
            Signed, not generated. One JSON file carries your voice, your
            patterns, your values — into any model, any chat, any agent.
          </p>
          <div className={styles.heroCtas}>
            <Link to="/quickstart" className={styles.cta}>
              Quick start ↗
            </Link>
            <Link to="/spec" className={styles.ctaGhost}>
              Read the spec
            </Link>
          </div>
          <div className={styles.heroMeta}>
            V1.0 stable &nbsp;·&nbsp; MIT license &nbsp;·&nbsp; 15 CLI commands
          </div>
        </div>

        <div className={styles.plate}>
          <div className={styles.plateHead}>
            <span>me.idiomark.json</span>
            <span>signed 2026-12-03</span>
          </div>
          <div className={styles.plateBody}>
            <pre className={styles.plateCode}>
              <code>
                {'{\n  '}
                <K>"id"</K>
                {': '}
                <S>"idiomark:me:v1"</S>
                {',\n  '}
                <K>"metadata"</K>
                {': {\n    '}
                <K>"name"</K>
                {': '}
                <S>"Your Name"</S>
                {',\n    '}
                <K>"version"</K>
                {': '}
                <S>"1.0.0"</S>
                {',\n    '}
                <K>"signed"</K>
                {': '}
                <S>"2026-12-03"</S>
                {'\n  },\n  '}
                <K>"personality"</K>
                {': {\n    '}
                <K>"voice"</K>
                {': {\n      '}
                <K>"tone"</K>
                {': '}
                <S>"warm, precise, wry"</S>
                {',\n      '}
                <K>"register"</K>
                {': '}
                <S>"first person"</S>
                {',\n      '}
                <K>"quirks"</K>
                {': ['}
                <S>"asides"</S>
                {', '}
                <S>"no hype"</S>
                {']\n    },\n    '}
                <K>"patterns"</K>
                {': {\n      '}
                <K>"greeting"</K>
                {': '}
                <S>"Hello —"</S>
                {',\n      '}
                <K>"signoff"</K>
                {': '}
                <S>"Yours in ink,"</S>
                {'\n    },\n    '}
                <K>"values"</K>
                {': ['}
                <S>"clarity"</S>
                {', '}
                <S>"reasoning"</S>
                {'],\n    '}
                <K>"knowledge"</K>
                {': {\n      '}
                <K>"domains"</K>
                {': ['}
                <S>"typesystems"</S>
                {']\n    }\n  }\n}'}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </header>
  );
}

const STATS = [
  { number: '15', label: 'CLI commands' },
  { number: '100', unit: '%', label: 'TypeScript' },
  { number: 'V1+V2', label: 'Specifications' },
  { number: 'MIT', label: 'Open source' },
];

function StatSection() {
  return (
    <section className={styles.stats}>
      <div className={styles.statsInner}>
        {STATS.map((s, i) => (
          <React.Fragment key={s.label}>
            {i > 0 && <span className={styles.statDot} />}
            <div>
              <div className={styles.statNumber}>
                {s.number}
                {s.unit && <span className={styles.statNumberUnit}>{s.unit}</span>}
              </div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

function WhyIdiomark() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionKicker}>Why Idiomark</div>
      <div className={styles.whyGrid}>
        <div className={styles.whyItem}>
          <span className={styles.whyIdx}>01</span>
          <h3 className={styles.whyTitle}>The Problem</h3>
          <p className={styles.whyBody}>
            AI models generate generic responses by default. Every interaction
            feels the same. There's no standard way to capture, share, or reuse
            personality across systems. Your digital voice gets lost in the
            noise.
          </p>
        </div>
        <div className={styles.whyItem}>
          <span className={styles.whyIdx}>02</span>
          <h3 className={styles.whyTitle}>The Solution</h3>
          <p className={styles.whyBody}>
            Idiomark provides a standardized JSON format for personality
            profiles that works across any AI system. Extract once, use
            everywhere—with consistent, recognizable results. Your voice,
            portable forever.
          </p>
        </div>
      </div>
    </section>
  );
}

const CAPABILITIES = [
  {
    idx: '01',
    name: 'Extract personality',
    desc: 'Capture voice, tone, patterns, and domain knowledge from your own writing with a single CLI command.',
  },
  {
    idx: '02',
    name: 'Portable profiles',
    desc: 'Idiomark files work across any AI system. Consistent responses, every time, everywhere.',
  },
  {
    idx: '03',
    name: 'Nuanced control',
    desc: 'Fine-grained personality dimensions from voice and tone to Big Five traits.',
  },
  {
    idx: '04',
    name: 'MCP server',
    desc: 'Expose profiles to AI agents over the Model Context Protocol with @idiomark/mcp.',
  },
  {
    idx: '05',
    name: 'V2 experimental',
    desc: 'Big Five traits, linguistic markers, cognitive patterns—features graduate to stable when proven.',
  },
  {
    idx: '06',
    name: 'CLI & SDK',
    desc: 'Command-line tools for rapid iteration, plus a fully-typed TypeScript SDK.',
  },
];

function CapabilitiesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionKicker}>Capabilities</div>
      <h2 className={styles.sectionTitle}>Extract once. Sound like you.</h2>
      <div className={styles.capGrid}>
        {CAPABILITIES.map((c) => (
          <div key={c.idx} className={styles.capItem}>
            <span className={styles.capIdx}>{c.idx}</span>
            <span className={styles.capName}>{c.name}</span>
            <p className={styles.capDesc}>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const PACKAGES = [
  { idx: '01', name: '@idiomark/core', desc: 'Schema, loader, reader, validator, generator' },
  { idx: '02', name: '@idiomark/sdk', desc: 'High-level API for consuming profiles' },
  { idx: '03', name: '@idiomark/cli', desc: 'idiomark command-line tool' },
  { idx: '04', name: '@idiomark/inference', desc: 'Apply a profile to AI responses' },
  { idx: '05', name: '@idiomark/mcp', desc: 'MCP server exposing profiles to agents' },
  { idx: '06', name: '@idiomark/projectors', desc: 'Project a profile onto tasks' },
];

function PackagesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionKicker}>The Toolkit</div>
      <h2 className={styles.sectionTitle}>Six packages. One standard.</h2>
      <ul className={styles.pkgList}>
        {PACKAGES.map((pkg) => (
          <li key={pkg.idx} className={styles.pkgRow}>
            <Link
              className={styles.pkgLink}
              href={`https://github.com/idiomark/idiomark/tree/main/packages/${pkg.name.replace('@idiomark/', '')}`}>
              <span className={styles.pkgIdx}>{pkg.idx}</span>
              <span className={styles.pkgName}>{pkg.name}</span>
              <span className={styles.pkgLeader} />
              <span className={styles.pkgDesc}>{pkg.desc}</span>
              <span className={styles.pkgArrow}>↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SpecSection() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionKicker}>Specification</div>
      <h2 className={styles.sectionTitle}>Open and versioned.</h2>
      <p className={styles.specBody}>
        MIT licensed. The stable core schema lives in{' '}
        <Link href="https://github.com/idiomark/idiomark/tree/main/spec/v1">
          <code>spec/v1</code>
        </Link>
        ; draft v2 — Big Five, linguistic markers, cognitive patterns — develops
        openly in{' '}
        <Link href="https://github.com/idiomark/idiomark/tree/main/spec/v2">
          <code>spec/v2</code>
        </Link>
        .
      </p>
      <div className={styles.statusRow}>
        <span className={clsx(styles.chip, styles.chipGold)}>v1 · stable</span>
        <span className={styles.chip}>v2 · draft</span>
        <span className={styles.chip}>MIT</span>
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
    <section className={styles.section}>
      <div className={styles.sectionKicker}>Artifact Preview</div>
      <div className={styles.codeSplit}>
        <div>
          <div className={styles.codeLabel}>CLI</div>
          <div className={styles.plate}>
            <div className={styles.plateHead}>
              <span>terminal</span>
            </div>
            <div className={styles.plateBody}>
              <pre className={styles.plateCode}>
                <code>{bashCode}</code>
              </pre>
            </div>
          </div>
        </div>
        <div>
          <div className={styles.codeLabel}>SDK</div>
          <div className={styles.plate}>
            <div className={styles.plateHead}>
              <span>reader.ts</span>
              <span>format: idiomark v1</span>
            </div>
            <div className={styles.plateBody}>
              <pre className={styles.plateCode}>
                <code>{tsCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CLOSING_FRAMES = [
  'sound like you',
  'understand you',
  'write like you',
  'think like you',
  'act like you',
  'remember you',
];

function ClosingHeadline() {
  const [frame, setFrame] = React.useState(0);
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setFrame((f) => (f + 1) % CLOSING_FRAMES.length);
        setVisible(true);
      }, 420);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const phrase = CLOSING_FRAMES[frame];
  return (
    <h2 className={styles.interludeH2}>
      Make AI{' '}
      <span className={clsx(visible ? null : styles.interludeFade)}>
        {phrase}
      </span>
      <span className={styles.interludeDot}>.</span>
    </h2>
  );
}

function CTASection() {
  return (
    <section className={styles.interlude}>
      <div className={styles.interludeField} />
      <div className={styles.interludeInner}>
        <div className={styles.interludeKicker}>Preserve you, naturally</div>
        <ClosingHeadline />
        <p className={styles.interludeSub}>
          Motion, speech, feel, thought — the person comes before the audio.
        </p>
        <div className={styles.interludeCtas}>
          <Link to="/quickstart" className={styles.interludeCta}>
            Get started ↗
          </Link>
          <Link to="/spec" className={styles.interludeGhost}>
            Read the spec
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="A standardized format for capturing, storing, and carrying human personality traits — your voice, portable.">
      <HomepageHero />
      <main style={{ width: '100%' }}>
        <StatSection />
        <WhyIdiomark />
        <CapabilitiesSection />
        <PackagesSection />
        <SpecSection />
        <CodeExample />
        <CTASection />
      </main>
    </Layout>
  );
}
