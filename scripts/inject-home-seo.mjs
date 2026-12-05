#!/usr/bin/env node
/**
 * Injects homepage SEO section and JSON-LD into dist/index.html from scripts/home-seo.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  HOME_H1,
  HOME_TITLE,
  HOME_META_DESCRIPTION,
  SITE_HOST,
  homeJsonLdScripts,
  homeSeoSectionHtml,
  HOME_SEO_STYLES,
} from './home-seo.mjs';

const distIndex = path.resolve('dist', 'index.html');
const MARKER = '<!-- WF_HOME_SEO_INJECT -->';

if (!fs.existsSync(distIndex)) {
  console.error('inject-home-seo: dist/index.html not found — run assemble-dist first');
  process.exit(1);
}

let html = fs.readFileSync(distIndex, 'utf8');

const styleBlock = `<style id="wf-home-seo-styles">${HOME_SEO_STYLES}</style>`;

const injection = `${styleBlock}
\t${MARKER}
\t${homeSeoSectionHtml()}`;

// Remove legacy hidden SEO block if present
html = html.replace(
  /<section class="sr_only" id="seo-prerender">[\s\S]*?<\/section>\s*/i,
  '',
);

// Replace marker + section if re-running
if (html.includes(MARKER)) {
  html = html.replace(
    /<style id="wf-home-seo-styles">[\s\S]*?<\/style>\s*<!-- WF_HOME_SEO_INJECT -->[\s\S]*?<\/article>\s*/i,
    `${injection}\n\t`,
  );
} else {
  const anchor = '<footer id="wf-site-footer">';
  if (!html.includes(anchor)) {
    console.error('inject-home-seo: footer anchor not found');
    process.exit(1);
  }
  html = html.replace(anchor, `${injection}\n\t${anchor}`);
}

if (!html.includes('wf-home-guide')) {
  html = html.replace('<body class="wf-has-editor-footer">', '<body class="wf-has-editor-footer wf-home-guide">');
}

// Title and meta description
html = html.replace(/<title>[^<]*<\/title>/i, `<title>${HOME_TITLE}</title>`);
html = html.replace(
  /<meta name="description" content="[^"]*"\s*\/?>/i,
  `<meta name="description" content="${HOME_META_DESCRIPTION}" />`,
);
if (!html.includes('rel="canonical"')) {
  html = html.replace(
    '</head>',
    `\t<link rel="canonical" href="${SITE_HOST}/" />\n</head>`,
  );
} else {
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${SITE_HOST}/" />`,
  );
}

// Replace or add JSON-LD (WebApplication + FAQPage)
html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
const headClose = html.lastIndexOf('</head>');
if (headClose === -1) {
  console.error('inject-home-seo: </head> not found');
  process.exit(1);
}
html = `${html.slice(0, headClose)}\n\t${homeJsonLdScripts()}\n${html.slice(headClose)}`;

// Sanity: single H1 with expected text
const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
if (h1Matches.length !== 1) {
  console.error(`inject-home-seo: expected 1 h1, found ${h1Matches.length}`);
  process.exit(1);
}
const h1Text = h1Matches[0][1].replace(/<[^>]+>/g, '').trim();
if (h1Text !== HOME_H1) {
  console.error('inject-home-seo: H1 text mismatch');
  process.exit(1);
}

fs.writeFileSync(distIndex, html);
console.log('inject-home-seo: updated dist/index.html (1 h1, FAQ JSON-LD, guide section)');