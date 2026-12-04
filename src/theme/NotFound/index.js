import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from '@site/src/pages/whitepaper.module.css';

/* Signed Edition 404 — one gold dot, hairline CTAs, no drama. */
export default function NotFoundWrapper() {
  return (
    <Layout title="Page not found">
      <div className={styles.page}>
        <div className={styles.inner}>
          <div className={styles.kicker}>404 — Not found</div>
          <h1 className={styles.title}>
            Nothing signed here<span className={styles.dot}>.</span>
          </h1>
          <p className={styles.lead}>
            This page doesn't exist. The spec, the docs, and the blog do.
          </p>
          <div className={styles.ctas}>
            <Link to="/" className={styles.cta}>
              Start over ↗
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
