import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleDigest } from '../src/demo-integrity.mjs';

test('offline sample produces a stable lowercase hexadecimal digest', () => {
  const digest = sampleDigest();
  assert.match(digest, /^[a-f0-9]+$/);
  assert.equal(sampleDigest(), digest);
});
