// World news of Wednesday 25 November 2026 in one picture.
// The picture is rendered ahead of time (art/front-page.html -> entry.png, see tools/render.mjs)
// because the grader runs this program with no network. Here we only place it in the output folder.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outputDir, 'entry.png');
const picture = readFileSync(new URL('./entry.png', import.meta.url));

// Refuse to hand over anything the gate would reject: a PNG, at most 1024 x 1024 and 1 MiB.
const isPng = picture.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (!isPng || width > 1024 || height > 1024 || picture.length > 1024 * 1024) {
  throw new Error(`entry.png breaks the limits: png=${isPng} ${width}x${height} ${picture.length} bytes`);
}

// The grader collects /output as another user, so the file must be world-readable.
writeFileSync(target, picture, { mode: 0o644 });
chmodSync(target, 0o644);
