import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
import { mkdirSync, cpSync, writeFileSync, existsSync } from 'node:fs';
import { buildDossier } from './vendor/makefun-frontend.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = __dirname;
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

console.log(`[main] Building NusaStat hand-in. Output directory: ${outputDir}`);

// Create output directory
mkdirSync(outputDir, { recursive: true });

// Recursively copy app/ and screenshots/ if they exist
const appDir = join(repoRoot, 'app');
const screenshotsDir = join(repoRoot, 'screenshots');

if (existsSync(appDir)) {
  cpSync(appDir, join(outputDir, 'app'), { recursive: true });
} else {
  mkdirSync(join(outputDir, 'app'), { recursive: true });
}

if (existsSync(screenshotsDir)) {
  cpSync(screenshotsDir, join(outputDir, 'screenshots'), { recursive: true });
} else {
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
}

// Build dossier with exact required options
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144,
  },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(outputDir, 'dossier.json'), JSON.stringify(dossier, null, 2));
console.log('[main] Dossier built successfully.');
