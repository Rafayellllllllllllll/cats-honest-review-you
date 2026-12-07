// Writes the honest review a cat would give its human, as one line.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "You finally bought the expensive tuna, then asked if I liked it while I was already eating off your still-warm laptop.");
