import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const lockfile = readFileSync(
  fileURLToPath(new URL('../../pnpm-lock.yaml', import.meta.url)),
  'utf8',
);

const firstPatchedVersion: Record<string, string> = {
  vite: '8.3.7',
  zod: '4.6.6',
  minimatch: '11.0.10',
  '@modelcontextprotocol/server': '2.3.0',
  semver: '7.8.6',
};

function lockedVersions(name: string): string[] {
  const escaped = name.replace(/[.*+?^${}()|[\]\\/]/gu, '\\$&');
  const pattern = new RegExp(`^  '?${escaped}@(\\d+\\.\\d+\\.\\d+)[(':]`, 'gmu');
  return [...new Set([...lockfile.matchAll(pattern)].map((match) => match[1] ?? ''))];
}

function isBelow(version: string, minimum: string): boolean {
  const left = version.split('.').map(Number);
  const right = minimum.split('.').map(Number);
  for (let index = 0; index < 3; index += 1) {
    const difference = (left[index] ?? 0) - (right[index] ?? 0);
    if (difference !== 0) return difference < 0;
  }
  return false;
}

describe('pnpm lockfile', () => {
  it.each(Object.entries(firstPatchedVersion))(
    'resolves %s only to versions with the published security fix',
    (name, minimum) => {
      const versions = lockedVersions(name);
      expect(versions.length).toBeGreaterThan(0);
      expect(versions.filter((version) => isBelow(version, minimum))).toEqual([]);
    },
  );
});
