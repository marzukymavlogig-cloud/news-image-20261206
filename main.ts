// main.ts — writes the 6 December 2026 world-news front page ("THE WORLD.") as a PNG.
//
// Usage: node --experimental-strip-types main.ts [output-path]
// The poster is bundled next to this file as entry.png and is located via
// import.meta.url, so the script works from any working directory. The output
// goes to $MAKEFUN_OUTPUT_DIR/entry.png (default /output/entry.png), or to the
// path given as the first argument.
// Output is byte-for-byte deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024; // 1 MiB
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXPECTED_SIDE = 1024;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function checkPng(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < 8 + 25 + 12) fail("bundled image is too small to be a PNG");
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) fail("bundled image is not a PNG (bad signature)");
  if (bytes.subarray(12, 16).toString("latin1") !== "IHDR") fail("PNG is missing its IHDR header");
  // A complete PNG ends with the 12-byte IEND chunk: length 0, "IEND", fixed CRC.
  const tail = bytes.subarray(bytes.length - 12);
  if (tail.readUInt32BE(0) !== 0 || tail.subarray(4, 8).toString("latin1") !== "IEND") {
    fail("PNG is truncated (no IEND chunk at end of file)");
  }
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

const src = fileURLToPath(new URL("./entry.png", import.meta.url));
// The grader gives an output directory in MAKEFUN_OUTPUT_DIR (default /output) and reads
// <dir>/entry.png from it. An explicit path argument still wins, for local testing.
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const out = process.argv[2] ? resolve(process.argv[2]) : join(outDir, "entry.png");

let bytes: Buffer;
try {
  bytes = readFileSync(src);
} catch (err) {
  fail(`cannot read bundled poster at ${src}: ${(err as Error).message}`);
}

if (bytes.length > MAX_BYTES) fail(`poster is ${bytes.length} bytes, over the 1 MiB limit`);
const { width, height } = checkPng(bytes);
if (width !== EXPECTED_SIDE || height !== EXPECTED_SIDE) {
  fail(`poster is ${width}x${height}, expected ${EXPECTED_SIDE}x${EXPECTED_SIDE}`);
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, bytes);

console.log(`main.ts: wrote ${out} (${width}x${height} PNG, ${bytes.length} bytes) — THE WORLD., Sunday 6 December 2026`);
