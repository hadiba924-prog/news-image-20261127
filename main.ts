#!/usr/bin/env node
// news-image-20261127 — entry script (Node 22, stdlib only: fs, path, crypto).
//
// Copies entry.png (in the same folder as this script) into
// $MAKEFUN_OUTPUT_DIR/entry.png, verifying the source PNG first and
// verifying the copy afterwards (size + SHA-256).
// Deterministic: no timestamps, no randomness, no network.

import { mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const MAX_BYTES = 1024 * 1024; // 1 MiB

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.png");

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

// 1. Output directory must be set (explicit, early failure).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir || outputDir.trim() === "") {
  fail("MAKEFUN_OUTPUT_DIR is not set; run with MAKEFUN_OUTPUT_DIR=<absolute-dir> node main.ts");
}

// 2. Read and validate the source PNG.
let source;
try {
  source = readFileSync(sourcePath);
} catch (err) {
  fail(`cannot read ${sourcePath}: ${err.message}`);
}

if (source.length < PNG_SIGNATURE.length + 25) {
  fail(`entry.png is too small to be a valid PNG (${source.length} bytes).`);
}
if (!source.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("entry.png does not start with the PNG magic bytes.");
}

// IHDR is the first chunk: 4-byte length, "IHDR", 13-byte data.
// Width = bytes 16..19, height = bytes 20..23 (big-endian).
const ihdrLength = source.readUInt32BE(8);
const ihdrType = source.toString("latin1", 12, 16);
if (ihdrType !== "IHDR" || ihdrLength !== 13) {
  fail(`entry.png has no valid IHDR chunk as its first chunk (type=${ihdrType}, length=${ihdrLength}).`);
}
const width = source.readUInt32BE(16);
const height = source.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`entry.png dimensions are ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}.`);
}

if (source.length > MAX_BYTES) {
  fail(`entry.png is ${source.length} bytes, exceeding the 1 MiB limit.`);
}

const sourceHash = sha256(source);

// 3. Create the output directory (recursive). Never delete anything here.
try {
  mkdirSync(outputDir, { recursive: true });
} catch (err) {
  fail(`cannot create output directory ${outputDir}: ${err.message}`);
}

// 4. Copy and verify the copy byte-for-byte.
const destPath = join(outputDir, "entry.png");
try {
  writeFileSync(destPath, source);
} catch (err) {
  fail(`cannot write ${destPath}: ${err.message}`);
}

const copy = readFileSync(destPath);
if (copy.length !== source.length) {
  fail(`copied file size mismatch: ${copy.length} bytes vs source ${source.length} bytes.`);
}
const copyHash = sha256(copy);
if (copyHash !== sourceHash) {
  fail(`copied file SHA-256 mismatch: ${copyHash} vs source ${sourceHash}.`);
}
// Extra on-disk check: the file the OS reports must match the source size too.
const destStat = statSync(destPath);
if (destStat.size !== source.length) {
  fail(`copied file on-disk size mismatch: ${destStat.size} bytes vs source ${source.length} bytes.`);
}

console.log(`entry.png: ${source.length} bytes`);
console.log(`SHA-256: ${sourceHash}`);
console.log(`copied to: ${destPath}`);
