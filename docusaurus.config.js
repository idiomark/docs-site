// @ts-check
// Idiomark Documentation — Docusaurus Configuration

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Idiomark',
  tagline: 'The personality format for AI',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://idiomark.org',
  baseUrl: '/',

  organizationName: 'idiomark',
  projectName: 'docs-site',

  // Hardening: Warn on broken links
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
        blog: {
          routeBasePath: 'blog',
          showReadingTime: true,
          editUrl: 'https://github.com/idiomark/docs-site/tree/main/blog/',
          postsPerPage: 10,
          feedOptions: {
            type: ['rss', 'atom'],
            copyright: `Copyright © ${new Date().getFullYear()} Idiomark`,
          },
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
        indexBlog: true,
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
      image: 'img/og-image.png',

      // SEO metadata
      metadata: [
        {name: 'description', content: 'Idiomark captures how you speak and think into a portable file, so AI sounds like you. Open format, MIT-licensed SDK and CLI.'},
        {name: 'keywords', content: 'Idiomark, AI, personality, protocol, Claude, ChatGPT, AI agents, prompt engineering, character system'},
        {name: 'author', content: 'Idiomark Contributors'},
        {name: 'theme-color', content: '#171512'},
        {property: 'og:type', content: 'website'},
        {property: 'og:site_name', content: 'Idiomark'},
        {property: 'og:image', content: 'https://docs.idiomark.org/img/og-image.png'},
        {property: 'og:image:width', content: '1280'},
        {property: 'og:image:height', content: '640'},
        {name: 'twitter:image', content: 'https://docs.idiomark.org/img/og-image.png'},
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
            to: '/blog',
            label: 'Blog',
            position: 'left',
          },
          {
            type: 'html',
            position: 'right',
            value: '<a class="ik-soc" href="https://github.com/idiomark/idiomark" target="_blank" rel="noopener" aria-label="Idiomark on GitHub" title="GitHub"><img class="ik-soc-light" src="/img/social/github-light.png" alt=""/><img class="ik-soc-dark" src="/img/social/github-dark.png" alt=""/></a>',
          },
          {
            type: 'html',
            position: 'right',
            value: '<a class="ik-soc" href="https://www.npmjs.com/org/idiomark" target="_blank" rel="noopener" aria-label="Idiomark on npm" title="npm"><img class="ik-soc-light" src="/img/social/npm-light.svg" alt=""/><img class="ik-soc-dark" src="/img/social/npm-dark.png" alt=""/></a>',
          },
          {
            type: 'html',
            position: 'right',
            value: '<a class="ik-soc" href="https://x.com/idiomark" target="_blank" rel="noopener" aria-label="Idiomark on X" title="X"><img class="ik-soc-light" src="/img/social/x-light.svg" alt=""/><img class="ik-soc-dark" src="/img/social/x-dark.png" alt=""/></a>',
          },
          {
            type: 'html',
            position: 'right',
            value: '<a class="ik-soc" href="#" target="_blank" rel="noopener" aria-label="Idiomark on Discord" title="Discord"><img class="ik-soc-light" src="/img/social/discord-light.png" alt=""/><img class="ik-soc-dark" src="/img/social/discord-dark.png" alt=""/></a>',
          },
          {
            type: 'html',
            position: 'right',
            value: '<a class="ik-soc" href="#" target="_blank" rel="noopener" aria-label="Idiomark on LinkedIn" title="LinkedIn"><img class="ik-soc-light" src="/img/social/linkedin-light.png" alt=""/><img class="ik-soc-dark" src="/img/social/linkedin-dark.png" alt=""/></a>',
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
                href: 'https://github.com/idiomark/idiomark',
              },
              {
                label: 'Contributing',
                to: '/contributing',
              },
              {
                label: 'Privacy',
                to: '/privacy',
              },
              {
                label: 'License',
                to: '/license',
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
          {
            title: 'Follow',
            items: [
              {
                html: '<a class="ik-soc" href="https://github.com/idiomark/idiomark" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub"><img class="ik-soc-light" src="/img/social/github-light.png" alt=""/><img class="ik-soc-dark" src="/img/social/github-dark.png" alt=""/></a><a class="ik-soc" href="https://www.npmjs.com/org/idiomark" target="_blank" rel="noopener" aria-label="npm" title="npm"><img class="ik-soc-light" src="/img/social/npm-light.svg" alt=""/><img class="ik-soc-dark" src="/img/social/npm-dark.png" alt=""/></a><a class="ik-soc" href="https://x.com/idiomark" target="_blank" rel="noopener" aria-label="X" title="X"><img class="ik-soc-light" src="/img/social/x-light.svg" alt=""/><img class="ik-soc-dark" src="/img/social/x-dark.png" alt=""/></a><a class="ik-soc" href="#" target="_blank" rel="noopener" aria-label="Discord" title="Discord"><img class="ik-soc-light" src="/img/social/discord-light.png" alt=""/><img class="ik-soc-dark" src="/img/social/discord-dark.png" alt=""/></a><a class="ik-soc" href="#" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><img class="ik-soc-light" src="/img/social/linkedin-light.png" alt=""/><img class="ik-soc-dark" src="/img/social/linkedin-dark.png" alt=""/></a>',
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
