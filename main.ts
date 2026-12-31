// Boost-X entry: copies POSTS.json (the four @Musekk001 quote posts
// for boost-x-daily-20261230-2000) into the grader output directory.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(here, 'POSTS.json');
const target = join(outDir, 'POSTS.json');
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
