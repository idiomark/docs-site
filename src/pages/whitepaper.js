import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './whitepaper.module.css';

/* STAGED PLACEHOLDER — the Idiomark whitepaper is not yet published.
   Backfill this page (or replace with the PDF/HTML paper) when the paper lands.
   Draft staging lives in the vault: 10_PROJECTS/idiomark-brand/whitepaper/. */

export default function Whitepaper() {
  return (
    <Layout
      title="Whitepaper"
      description="The Idiomark whitepaper — the research behind the personality format. In progress.">
      <div className={styles.page}>
        <div className={styles.inner}>
          <div className={styles.kicker}>The Idiomark Whitepaper</div>
          <h1 className={styles.title}>
            Signed, not generated<span className={styles.dot}>.</span>
          </h1>
          <p className={styles.lead}>
            The whitepaper is in progress: the research and design rationale
            behind the personality format — why AI writing converges, what a
            portable voice actually captures, and how signing works. It will
            be published here.
          </p>
          <div className={styles.statusRow}>
            <span className={styles.chip + ' ' + styles.chipGold}>in progress</span>
            <span className={styles.chip}>coming soon</span>
          </div>
          <div className={styles.ctas}>
            <Link to="/spec" className={styles.cta}>
              Read the spec ↗
            </Link>
            <Link to="/blog" className={styles.ctaGhost}>
              From the blog
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
