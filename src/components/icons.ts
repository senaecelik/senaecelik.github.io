import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, 'node_modules', p), 'utf8');

export function lucide(name: string): string {
  const s = read(`lucide-static/icons/${name}.svg`);
  const inner = s.match(/>\s*((?:<(?:path|rect|circle|line|polyline|polygon|ellipse)[^>]*\/>\s*)+)<\/svg>/s)?.[1] ?? '';
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
}

export function brand(name: 'github' | 'medium'): string {
  const d = read(`simple-icons/icons/${name}.svg`).match(/<path d="([^"]+)"/)?.[1] ?? '';
  return `<svg viewBox="0 0 24 24" class="brand" aria-hidden="true"><path d="${d}"/></svg>`;
}

export const linkedinMark = '<b class="in" aria-hidden="true">in</b>';
