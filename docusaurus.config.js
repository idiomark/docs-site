// @ts-check
// Idiomark Documentation — Docusaurus Configuration

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Idiomark',
  tagline: 'An open standard for portable AI personality',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://docs.idiomark.org',
  baseUrl: '/',

  organizationName: 'idiomark',
  projectName: 'docs-site',

  // Hardening: Warn on broken links (allow i18n builds to succeed)
  onBrokenLinks: 'warn',
  markdown: {
    format: 'mdx',
    mermaid: true,
    preprocessor: ({filePath, fileContent}) => {
      return fileContent;
    },
    mdx1Compat: {
      comments: true,
      admonitions: true,
      headingIds: true,
    },
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    }
  },

  // Hardening: Add trailing slash for consistent URLs
  trailingSlash: false,

  // i18n temporarily disabled - re-enable when content is stable
  // Original locales: ['en', 'zh-Hans', 'ja', 'ko', 'es', 'pt-BR', 'fr', 'de']
  // i18n folder preserved at ./i18n/ for future translation work
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-Hans', 'ja', 'ko', 'es', 'pt-BR', 'fr', 'de'],
    localeConfigs: {
      'en': { label: 'English' },
      'zh-Hans': { label: '简体中文' },
      'ja': { label: '日本語' },
      'ko': { label: '한국어' },
      'es': { label: 'Español' },
      'pt-BR': { label: 'Português (Brasil)' },
      'fr': { label: 'Français' },
      'de': { label: 'Deutsch' },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/idiomark/docs-site/tree/main/docs/',
          editCurrentVersion: true,
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          // Exclude internal content from build
          exclude: [
            '**/plans/**',
            '**/publications/**',
            '**/proposals/**',
            '**/*.internal.*',
          ],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',

      // SEO metadata
      metadata: [
        {name: 'description', content: 'Idiomark - The missing standard for AI personality. Define, share, and use personality profiles across AI platforms.'},
        {name: 'keywords', content: 'Idiomark, AI, personality, protocol, Claude, ChatGPT, AI agents, prompt engineering, character system'},
        {name: 'author', content: 'Idiomark Contributors'},
        {name: 'theme-color', content: '#B8402A'},
        {property: 'og:type', content: 'website'},
        {property: 'og:site_name', content: 'Idiomark'},
        {property: 'og:image:width', content: '1200'},
        {property: 'og:image:height', content: '600'},
        {name: 'twitter:card', content: 'summary_large_image'},
      ],

      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Idiomark',
        logo: {
          alt: 'Idiomark Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'doc',
            docId: 'intro',
            label: 'Documentation',
            position: 'left',
          },
          {
            type: 'doc',
            docId: 'quickstart',
            label: 'Quick Start',
            position: 'left',
          },
          {
            type: 'doc',
            docId: 'spec',
            label: 'Specification',
            position: 'left',
          },
          {
            type: 'doc',
            docId: 'cli',
            label: 'CLI',
            position: 'left',
          },
          {
            type: 'doc',
            docId: 'mcp-server',
            label: 'MCP',
            position: 'left',
          },
          {
            href: 'https://github.com/idiomark/idiomarkengine',
            label: 'GitHub',
            position: 'right',
          },
          {
            type: 'localeDropdown',
            position: 'right',
          },
          {
            href: 'https://npmjs.com/package/@idiomark/cli',
            label: 'npm',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              {
                label: 'Quick Start',
                to: '/quickstart',
              },
              {
                label: 'Specification',
                to: '/spec',
              },
              {
                label: 'CLI Reference',
                to: '/cli',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Contact',
                href: 'mailto:info@idiomark.org',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/idiomark/idiomarkengine',
              },
              {
                label: 'Contributing',
                to: '/contributing',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'V2 Features',
                to: '/v2-usage',
              },
              {
                label: 'Roadmap',
                to: '/roadmap',
              },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Idiomark`,
      },
      prism: {
        theme: prismThemes.vsLight,
        darkTheme: prismThemes.vsDark,
        additionalLanguages: ['bash', 'typescript', 'javascript', 'json', 'yaml'],
      },
      codeBlock: {
        showLineNumbers: true,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
    }),
};

export default config;
