import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './whitepaper.module.css';

/* License page — grounded in the repo LICENSE (BUSL 1.1, Licensor Jordan
   Newell, Change Date 2030-10-12 → MIT, noncommercial Additional Use Grant)
   and the org license layout: engine + docs-site BUSL, @idiomark/* packages
   MIT. Verify against LICENSE at repo root before editing claims. */

function License() {
  return (
    <Layout
      title="License"
      description="Idiomark licensing — the docs site and engine under BUSL 1.1, the packages under MIT.">
      <div className={styles.page}>
        <div className={styles.inner}>
          <div className={styles.kicker}>License</div>
          <h1 className={styles.title}>
            Open, with a spine<span className={styles.dot}>.</span>
          </h1>
          <p className={styles.lead}>
            The format is an open standard. The packages that implement it are
            MIT — use them anywhere, including commercially. The engine and
            this site carry the Business Source License 1.1 until they convert
            to MIT.
          </p>

          <div style={{maxWidth: '68ch', lineHeight: 1.7, fontSize: 15}}>
            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>
              Packages — MIT
            </h2>
            <p>
              Everything published under <code>@idiomark/*</code> — core, sdk,
              cli, inference, mcp, projectors — is licensed under the MIT
              License. Free for commercial use, no strings.
            </p>

            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>
              Engine and docs site — BUSL 1.1
            </h2>
            <p>
              The idiomark engine and this documentation site are licensed
              under the <a href="https://mariadb.com/bsl11/">Business Source License 1.1</a>.
              In plain terms:
            </p>
            <ul>
              <li>Personal, noncommercial, charitable, educational, research,
                and government use — including production — is granted.</li>
              <li>Commercial use of the engine or site source requires a
                written agreement with the licensor.</li>
              <li>On <strong>2030-10-12</strong> (or the fourth anniversary of
                each version's first public distribution, whichever comes
                first) it converts to MIT.</li>
            </ul>

            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>
              The format itself
            </h2>
            <p>
              The idiomark file format and its specification are open and
              versioned. You can implement a reader, writer, or validator for
              any language without asking anyone's permission — that's the
              point of a portable standard.
            </p>

            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>
              Full text
            </h2>
            <p>
              Complete license texts live in each repository's{' '}
              <code>LICENSE</code> file — see{' '}
              <a href="https://github.com/idiomark/docs-site/blob/main/LICENSE">
                docs-site/LICENSE
              </a>{' '}
              and the{' '}
              <a href="https://github.com/idiomark/idiomark">
                idiomark monorepo
              </a>.
            </p>
          </div>

          <div className={styles.ctas} style={{marginTop: 48}}>
            <Link to="/spec" className={styles.cta}>
              Read the spec ↗
            </Link>
            <Link to="/" className={styles.ctaGhost}>
              Back to start
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default License;
