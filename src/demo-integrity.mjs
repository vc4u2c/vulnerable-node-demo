import { createHash } from 'node:crypto';

// Offline training fixture. This value never guards a real download or user data.
export function sampleDigest() {
  return createHash('md5').update('catalog demo v1').digest('hex');
}
