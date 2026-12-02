import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "kitten.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`Source image not found: ${source}`);
  process.exit(1);
}

// The gate allows at most 1 MiB (1,048,576 bytes); refuse to ship an
// oversized image rather than fail the gate silently.
const size = statSync(source).size;
if (size > 1_048_576) {
  console.error(`Source image too large: ${size} bytes (max 1,048,576)`);
  process.exit(1);
}

// The gate accepts a whole PNG or JPEG; this entry ships a PNG, so check
// the 8-byte PNG signature before copying anything.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const header = readFileSync(source).subarray(0, 8);
if (!header.equals(PNG_SIGNATURE)) {
  console.error("Source image is not a valid PNG");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Verify the copy is byte-identical to the source before reporting success.
if (!readFileSync(source).equals(readFileSync(target))) {
  console.error("Copied entry.png does not match kitten.png");
  process.exit(1);
}
console.log(`Wrote ${target}`);
