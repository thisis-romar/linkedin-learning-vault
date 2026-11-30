#!/usr/bin/env node
/**
 * Convert Obsidian [[wikilinks]] to standard [markdown](links) with relative paths.
 * Builds a lookup index of all .md files, then rewrites every wikilink in-place.
 *
 * Usage: node scripts/convert-wikilinks.mjs [vault-root]
 *        Defaults to current working directory.
 */

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, dirname, extname } from 'node:path';

const ROOT = process.argv[2] || '.';
const OBSIDIAN_BASE = 'https://github.com/thisis-romar/linkedin-learning-vault/blob/obsidian-browse';
const SOURCE_LINK = /^(> <!-- lle:github-source --> )[^\r\n]*$/gm;

function rewireSourceLink(content, file) {
  const encoded = relative(ROOT, file).split(/[\\/]/).map(segment =>
    encodeURIComponent(segment).replace(/[!'()*]/g, char =>
      '%' + char.charCodeAt(0).toString(16).toUpperCase()),
  ).join('/');
  return content.replace(SOURCE_LINK, (_, prefix) =>
    `${prefix}[View this note for Obsidian](${OBSIDIAN_BASE}/${encoded})`,
  );
}

// ── Build note index: title → relative path from ROOT ───────────────
/** @type {Map<string, string>} lowercase title → path relative to ROOT */
const noteIndex = new Map();

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === 'scripts') continue;
      await walk(full);
    } else if (extname(e.name) === '.md') {
      const title = e.name.slice(0, -3); // strip .md
      const rel = relative(ROOT, full);   // e.g. Courses/Python Basics.md
      noteIndex.set(title.toLowerCase(), rel);
    }
  }
}

await walk(ROOT);
console.log(`Indexed ${noteIndex.size} notes`);

// ── Convert wikilinks in all .md files ──────────────────────────────
const WIKILINK_RE = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g;

let filesProcessed = 0;
let linksConverted = 0;

async function convert(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === 'scripts') continue;
      await convert(full);
    } else if (extname(e.name) === '.md') {
      const content = await readFile(full, 'utf-8');
      const fileDir = dirname(full);

      const converted = rewireSourceLink(content, full).replace(WIKILINK_RE, (match, target, display) => {
        const key = target.toLowerCase();
        const targetPath = noteIndex.get(key);
        if (!targetPath) return match; // leave unresolved links as-is

        // Compute relative path from this file's directory to the target
        const rel = relative(fileDir, join(ROOT, targetPath));
        // Use forward slashes and encode spaces/special chars for URLs
        const encoded = rel.split(/[\\/]/).map(s => encodeURIComponent(s)).join('/');
        const label = display || target;
        linksConverted++;
        return `[${label}](${encoded})`;
      });

      if (converted !== content) {
        await writeFile(full, converted);
        filesProcessed++;
      }
    }
  }
}

await convert(ROOT);
console.log(`Converted ${linksConverted} links across ${filesProcessed} files`);

// The hook documentation is outside the wikilink scan but has the same note link.
const hooksReadme = join(ROOT, '.githooks', 'README.md');
try {
  const original = await readFile(hooksReadme, 'utf-8');
  const updated = rewireSourceLink(original, hooksReadme);
  if (updated !== original) await writeFile(hooksReadme, updated);
} catch (err) {
  if (err.code !== 'ENOENT') throw err;
}

const readmePath = join(ROOT, 'README.md');
try {
  const original = await readFile(readmePath, 'utf-8');
  const browseBanner =
    '> **You are viewing the GitHub browsing version of the LinkedIn Learning Vault.**\n' +
    '> Start at [000 Map of Content.md](000%20Map%20of%20Content.md).\n' +
    '> Clone [obsidian-browse](../../tree/obsidian-browse) for the full Obsidian experience.\n\n';
  const updated = original.replace(
    /^> \*\*(?:You are on `obsidian-browse`|You are on `main`|You are viewing the GitHub-browseable mirror)[\s\S]*?(?=^## How to Access)/m,
    browseBanner,
  );
  if (updated !== original) await writeFile(readmePath, updated);
} catch (err) {
  if (err.code !== 'ENOENT') throw err;
}
