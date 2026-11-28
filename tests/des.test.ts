import { describe, expect, it } from 'bun:test';
import { bytesToHex, hexToBytes } from '../src/shared/utils';
import { decryptDes, encryptDes } from '../src/shared/des';
import { createLogger } from '../src/shared/logger';

describe('DES visualizer cipher core', () => {
  it('matches the standard DES known-answer vector for the first block', () => {
    const key = hexToBytes('133457799BBCDFF1');
    const plaintext = hexToBytes('0123456789ABCDEF');
    const ciphertext = encryptDes(key, plaintext, createLogger());

    expect(bytesToHex(ciphertext.slice(0, 8))).toBe('85e813540f0ab405');
  });

  it('round-trips messages of arbitrary length with PKCS#7 padding', () => {
    const key = hexToBytes('133457799BBCDFF1');
    const message = new TextEncoder().encode('DES blocks are eight bytes.');
    const ciphertext = encryptDes(key, message, createLogger());
    const plaintext = decryptDes(key, ciphertext, createLogger());

    expect(bytesToHex(plaintext)).toBe(bytesToHex(message));
  });

  it('records all sixteen Feistel updates and detailed DES stages', () => {
    const logger = createLogger();
    encryptDes(hexToBytes('133457799BBCDFF1'), hexToBytes('0123456789ABCDEF'), logger);
    const entries = logger.getEntries();

    expect(entries.filter((entry) => entry.type === 'round' && entry.description.startsWith('Feistel update')).length).toBe(32);
    expect(entries.some((entry) => entry.description.startsWith('Eight S-boxes'))).toBe(true);
    expect(entries.some((entry) => entry.description.startsWith('Initial permutation'))).toBe(true);
  });
});