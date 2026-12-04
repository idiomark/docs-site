import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './whitepaper.module.css';

/* Privacy policy — factual claims only. Verified 2026-12-03:
   no analytics/telemetry in the site config, search is client-side
   (@easyops-cn/docusaurus-search-local), fonts load from Bunny Fonts,
   site served as static assets via Cloudflare. Update this page if any
   of that changes. */

function Privacy() {
  return (
    <Layout
      title="Privacy"
      description="Idiomark privacy policy — what this site collects and does not.">
      <div className={styles.page}>
        <div className={styles.inner}>
          <div className={styles.kicker}>Privacy</div>
          <h1 className={styles.title}>
            What we collect<span className={styles.dot}>.</span>
          </h1>
          <p className={styles.lead}>
            Short version: nothing we could identify you with. This site has no
            analytics, no tracking pixels, and no advertising. We don't ask for
            your name, your email, or your writing.
          </p>

          <div style={{maxWidth: '68ch', lineHeight: 1.7, fontSize: 15}}>
            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>What happens when you visit</h2>
            <p>
              Pages are served as static files. Our hosting provider
              (Cloudflare) processes standard request data — IP address,
              user agent, requested URL — as part of serving any website. We
              don't access or analyze it.
            </p>

            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>Search</h2>
            <p>
              The documentation search runs entirely in your browser against an
              index downloaded with the page. Nothing you search for is sent to
              us or to a search API.
            </p>

            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>Fonts and external assets</h2>
            <p>
              Typefaces (Fraunces, JetBrains Mono) load from Bunny Fonts. If
              you prefer no third-party font requests, the site remains fully
              readable with system fallbacks.
            </p>

            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>Links out</h2>
            <p>
              Links to GitHub, npm, X, and other external sites are governed by
              those services' own policies.
            </p>

            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>Your writing</h2>
            <p>
              Idiomark profiles are extracted and stored by tools that run on
              your own machine. This website never receives them.
            </p>

            <h2 style={{fontSize: 22, margin: '32px 0 12px'}}>Contact</h2>
            <p>
              Questions about this policy: <a href="mailto:info@idiomark.org">info@idiomark.org</a>.
            </p>
          </div>

          <div className={styles.ctas} style={{marginTop: 48}}>
            <Link to="/" className={styles.cta}>
              Back to start ↗
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Privacy;
