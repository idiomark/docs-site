// @ts-check

/**
 * Idiomark Documentation Sidebar
 *
 * Launch-scope sections only: the .idiomark file format and the
 * personality engine packages. Everything else was inherited fiction,
 * removed 2026-11-25.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  mainSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsible: true,
      collapsed: false,
      items: [
        'intro',
        'why-idiomark',
        'getting-started',
        'quickstart',
        'installation',
      ],
    },
    {
      type: 'category',
      label: 'Core Concepts',
      collapsible: true,
      collapsed: false,
      items: [
        'format',
        'spec',
        'architecture',
        'faq',
      ],
    },
    {
      type: 'category',
      label: 'Packages',
      collapsible: true,
      collapsed: false,
      items: [
        'sdk',
        'cli',
        'inference',
        'mcp-server',
        'projectors',
        'v2-usage',
        'examples',
      ],
    },
    {
      type: 'category',
      label: 'Project',
      collapsible: true,
      collapsed: true,
      items: [
        'roadmap',
        'contributing',
      ],
    },
  ],
};

export default sidebars;
