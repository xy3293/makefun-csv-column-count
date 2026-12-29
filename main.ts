'use strict';

const fs = require('node:fs');
const path = require('node:path');

const LF = 10;
const QUOTE = 34;
const COMMA = 44;

// 0 = ignore, 1 = '"', 2 = ',', 3 = LF
const ACTION = new Uint8Array(256);
ACTION[QUOTE] = 1;
ACTION[COMMA] = 2;
ACTION[LF] = 3;

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

  const entries = fs.readdirSync(inputDir);
  const inFile = entries.find((name) => name.endsWith('.in'));
  if (!inFile) {
    throw new Error(`No .in file found in ${inputDir}`);
  }

  const id = inFile.slice(0, -3);
  const inPath = path.join(inputDir, inFile);
  const outPath = path.join(outputDir, `${id}.out`);

  const buf = fs.readFileSync(inPath);
  const len = buf.length;

  let out = Buffer.allocUnsafe(len === 0 ? 0 : Math.min(1 << 20, Math.max(65536, len)));
  let outPos = 0;
  const digits = new Uint8Array(20);

  function growOut() {
    const next = Buffer.allocUnsafe(Math.max(65536, out.length * 2));
    out.copy(next, 0, 0, outPos);
    out = next;
  }

  function emit(count) {
    if (outPos + 24 > out.length) {
      growOut();
    }
    if (count < 10) {
      out[outPos++] = 48 + count;
    } else if (count < 100) {
      const tens = (count / 10) | 0;
      out[outPos++] = 48 + tens;
      out[outPos++] = 48 + (count - tens * 10);
    } else {
      let n = count;
      let d = 0;
      while (n > 0) {
        const q = Math.floor(n / 10);
        digits[d++] = 48 + (n - q * 10);
        n = q;
      }
      while (d > 0) {
        out[outPos++] = digits[--d];
      }
    }
    out[outPos++] = LF;
  }

  // UTF-8 guarantees ASCII bytes (< 0x80) never appear inside multi-byte sequences.
  const action = ACTION;
  let inQuotes = false;
  let fields = 1;

  for (let i = 0; i < len; i++) {
    switch (action[buf[i]]) {
      case 0:
        break;
      case 1:
        if (inQuotes && i + 1 < len && buf[i + 1] === QUOTE) {
          i++;
        } else {
          inQuotes = !inQuotes;
        }
        break;
      case 2:
        if (!inQuotes) fields++;
        break;
      case 3:
        emit(fields);
        fields = 1;
        inQuotes = false;
        break;
    }
  }

  if (len > 0 && buf[len - 1] !== LF) {
    emit(fields);
  }

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  fs.writeFileSync(outPath, out.subarray(0, outPos));
}

main();
