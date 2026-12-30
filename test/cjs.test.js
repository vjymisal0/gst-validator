import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

test('CommonJS entry point exposes the public API', () => {
  const api = require('../src/index.cjs');
  assert.equal(typeof api.isValidGstin, 'function');
});

test('CommonJS and ESM give the same results', async () => {
  const cjs = require('../src/index.cjs');
  const esm = await import('../src/index.js');
  for (const input of ['27AAAPL1234C1ZE', '22AAACX0000X1ZA', '27AAIPS0000S1ZG', '27AA\u0131PS0000S1ZG', '99AAAPL1234C1ZE', null]) {
    assert.deepEqual(cjs.parseGstin(input), esm.parseGstin(input));
  }
});
