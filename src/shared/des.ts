import type { Logger } from './types';
import { bytesToHex } from './utils';

type Bits = number[];

const IP = [58, 50, 42, 34, 26, 18, 10, 2, 60, 52, 44, 36, 28, 20, 12, 4, 62, 54, 46, 38, 30, 22, 14, 6, 64, 56, 48, 40, 32, 24, 16, 8, 57, 49, 41, 33, 25, 17, 9, 1, 59, 51, 43, 35, 27, 19, 11, 3, 61, 53, 45, 37, 29, 21, 13, 5, 63, 55, 47, 39, 31, 23, 15, 7];
const FP = [40, 8, 48, 16, 56, 24, 64, 32, 39, 7, 47, 15, 55, 23, 63, 31, 38, 6, 46, 14, 54, 22, 62, 30, 37, 5, 45, 13, 53, 21, 61, 29, 36, 4, 44, 12, 52, 20, 60, 28, 35, 3, 43, 11, 51, 19, 59, 27, 34, 2, 42, 10, 50, 18, 58, 26, 33, 1, 41, 9, 49, 17, 57, 25];
const E = [32, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 8, 9, 10, 11, 12, 13, 12, 13, 14, 15, 16, 17, 16, 17, 18, 19, 20, 21, 20, 21, 22, 23, 24, 25, 24, 25, 26, 27, 28, 29, 28, 29, 30, 31, 32, 1];
const P = [16, 7, 20, 21, 29, 12, 28, 17, 1, 15, 23, 26, 5, 18, 31, 10, 2, 8, 24, 14, 32, 27, 3, 9, 19, 13, 30, 6, 22, 11, 4, 25];
const PC1 = [57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18, 10, 2, 59, 51, 43, 35, 27, 19, 11, 3, 60, 52, 44, 36, 63, 55, 47, 39, 31, 23, 15, 7, 62, 54, 46, 38, 30, 22, 14, 6, 61, 53, 45, 37, 29, 21, 13, 5, 28, 20, 12, 4];
const PC2 = [14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4, 26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47, 55, 30, 40, 51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32];
const SHIFTS = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1];
const S_BOXES = [
  [[14, 4, 13, 1, 2, 15, 11, 8, 3, 10, 6, 12, 5, 9, 0, 7], [0, 15, 7, 4, 14, 2, 13, 1, 10, 6, 12, 11, 9, 5, 3, 8], [4, 1, 14, 8, 13, 6, 2, 11, 15, 12, 9, 7, 3, 10, 5, 0], [15, 12, 8, 2, 4, 9, 1, 7, 5, 11, 3, 14, 10, 0, 6, 13]],
  [[15, 1, 8, 14, 6, 11, 3, 4, 9, 7, 2, 13, 12, 0, 5, 10], [3, 13, 4, 7, 15, 2, 8, 14, 12, 0, 1, 10, 6, 9, 11, 5], [0, 14, 7, 11, 10, 4, 13, 1, 5, 8, 12, 6, 9, 3, 2, 15], [13, 8, 10, 1, 3, 15, 4, 2, 11, 6, 7, 12, 0, 5, 14, 9]],
  [[10, 0, 9, 14, 6, 3, 15, 5, 1, 13, 12, 7, 11, 4, 2, 8], [13, 7, 0, 9, 3, 4, 6, 10, 2, 8, 5, 14, 12, 11, 15, 1], [13, 6, 4, 9, 8, 15, 3, 0, 11, 1, 2, 12, 5, 10, 14, 7], [1, 10, 13, 0, 6, 9, 8, 7, 4, 15, 14, 3, 11, 5, 2, 12]],
  [[7, 13, 14, 3, 0, 6, 9, 10, 1, 2, 8, 5, 11, 12, 4, 15], [13, 8, 11, 5, 6, 15, 0, 3, 4, 7, 2, 12, 1, 10, 14, 9], [10, 6, 9, 0, 12, 11, 7, 13, 15, 1, 3, 14, 5, 2, 8, 4], [3, 15, 0, 6, 10, 1, 13, 8, 9, 4, 5, 11, 12, 7, 2, 14]],
  [[2, 12, 4, 1, 7, 10, 11, 6, 8, 5, 3, 15, 13, 0, 14, 9], [14, 11, 2, 12, 4, 7, 13, 1, 5, 0, 15, 10, 3, 9, 8, 6], [4, 2, 1, 11, 10, 13, 7, 8, 15, 9, 12, 5, 6, 3, 0, 14], [11, 8, 12, 7, 1, 14, 2, 13, 6, 15, 0, 9, 10, 4, 5, 3]],
  [[12, 1, 10, 15, 9, 2, 6, 8, 0, 13, 3, 4, 14, 7, 5, 11], [10, 15, 4, 2, 7, 12, 9, 5, 6, 1, 13, 14, 0, 11, 3, 8], [9, 14, 15, 5, 2, 8, 12, 3, 7, 0, 4, 10, 1, 13, 11, 6], [4, 3, 2, 12, 9, 5, 15, 10, 11, 14, 1, 7, 6, 0, 8, 13]],
  [[4, 11, 2, 14, 15, 0, 8, 13, 3, 12, 9, 7, 5, 10, 6, 1], [13, 0, 11, 7, 4, 9, 1, 10, 14, 3, 5, 12, 2, 15, 8, 6], [1, 4, 11, 13, 12, 3, 7, 14, 10, 15, 6, 8, 0, 5, 9, 2], [6, 11, 13, 8, 1, 4, 10, 7, 9, 5, 0, 15, 14, 2, 3, 12]],
  [[13, 2, 8, 4, 6, 15, 11, 1, 10, 9, 3, 14, 5, 0, 12, 7], [1, 15, 13, 8, 10, 3, 7, 4, 12, 5, 6, 11, 0, 14, 9, 2], [7, 11, 4, 1, 9, 12, 14, 2, 0, 6, 10, 13, 15, 3, 5, 8], [2, 1, 14, 7, 4, 10, 8, 13, 15, 12, 9, 0, 3, 5, 6, 11]],
];

function bytesToBits(bytes: Uint8Array): Bits {
  const bits: Bits = [];
  for (const byte of bytes) {
    for (let shift = 7; shift >= 0; shift -= 1) bits.push((byte >> shift) & 1);
  }
  return bits;
}

function bitsToHex(bits: Bits): string {
  let hex = '';
  for (let index = 0; index < bits.length; index += 4) {
    hex += Number.parseInt(bits.slice(index, index + 4).join(''), 2).toString(16);
  }
  return hex;
}

function bitsToBytes(bits: Bits): Uint8Array {
  const bytes = new Uint8Array(bits.length / 8);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(bits.slice(index * 8, index * 8 + 8).join(''), 2);
  }
  return bytes;
}

function permute(bits: Bits, table: number[]): Bits {
  return table.map((position) => bits[position - 1]);
}

function xorBits(left: Bits, right: Bits): Bits {
  return left.map((bit, index) => bit ^ right[index]);
}

function rotateLeft(bits: Bits, count: number): Bits {
  return [...bits.slice(count), ...bits.slice(0, count)];
}

function bitsToNumber(bits: Bits): number {
  return Number.parseInt(bits.join(''), 2);
}

function stateDiffs(before: Bits, after: Bits) {
  const diffs: Array<{ index: number; before: number; after: number }> = [];
  before.forEach((bit, index) => {
    if (bit !== after[index]) diffs.push({ index, before: bit, after: after[index] });
  });
  return diffs;
}

function getRoundKeys(key: Uint8Array, logger: Logger): Bits[] {
  if (key.length !== 8) throw new RangeError('DES key must be exactly 8 bytes (16 hexadecimal characters).');

  const keyBits = bytesToBits(key);
  const selectedKey = permute(keyBits, PC1);
  let c = selectedKey.slice(0, 28);
  let d = selectedKey.slice(28);
  const roundKeys: Bits[] = [];

  logger.log({
    type: 'init',
    description: 'DES key loaded: 64 bits are supplied; 56 bits participate after parity positions are removed.',
    inputs: { keyHex: bytesToHex(key), keyBits: keyBits.join('') },
    outputs: { effectiveKeyBits: 56, parityBits: 8 },
  });
  logger.log({
    type: 'key-schedule',
    description: 'PC-1 selects and permutes the 56 effective key bits into C0 and D0.',
    inputs: { keyHex: bytesToHex(key), permutation: 'PC-1' },
    outputs: { c: bitsToHex(c), d: bitsToHex(d), combinedKey: bitsToHex(selectedKey) },
  });

  SHIFTS.forEach((shiftCount, index) => {
    const beforeC = bitsToHex(c);
    const beforeD = bitsToHex(d);
    c = rotateLeft(c, shiftCount);
    d = rotateLeft(d, shiftCount);
    const subkey = permute([...c, ...d], PC2);
    roundKeys.push(subkey);
    logger.log({
      type: 'key-schedule',
      description: `Round ${index + 1} key: rotate C and D left by ${shiftCount}, then select 48 bits with PC-2.`,
      inputs: { round: index + 1, shiftCount, cBefore: beforeC, dBefore: beforeD },
      outputs: { c: bitsToHex(c), d: bitsToHex(d), subkey: bitsToHex(subkey) },
    });
  });

  return roundKeys;
}

function substituteSBoxes(bits: Bits) {
  const output: Bits = [];
  const boxes = S_BOXES.map((box, index) => {
    const chunk = bits.slice(index * 6, index * 6 + 6);
    const row = chunk[0] * 2 + chunk[5];
    const column = bitsToNumber(chunk.slice(1, 5));
    const value = box[row][column];
    const result = value.toString(2).padStart(4, '0').split('').map(Number);
    output.push(...result);
    return {
      box: index + 1,
      input: bitsToHex(chunk),
      row,
      column,
      output: value.toString(16),
    };
  });
  return { output, boxes };
}

function processBlock(block: Uint8Array, roundKeys: Bits[], direction: 'encrypt' | 'decrypt', blockNumber: number, logger: Logger): Uint8Array {
  const inputBits = bytesToBits(block);
  const permutedInput = permute(inputBits, IP);
  let left = permutedInput.slice(0, 32);
  let right = permutedInput.slice(32);

  logger.log({
    type: 'block',
    description: `Block ${blockNumber}: read one 64-bit ${direction === 'encrypt' ? 'plaintext' : 'ciphertext'} block.`,
    inputs: { block: blockNumber, valueHex: bytesToHex(block), valueBits: inputBits.join('') },
    outputs: { block: blockNumber, state: bitsToHex(permutedInput) },
  });
  logger.log({
    type: 'permutation',
    description: 'Initial permutation (IP) reorders all 64 input bits, then splits them into L0 and R0.',
    inputs: { permutation: 'IP', input: bytesToHex(block) },
    outputs: { state: bitsToHex(permutedInput), left: bitsToHex(left), right: bitsToHex(right) },
  });

  const orderedKeys = direction === 'encrypt' ? roundKeys : [...roundKeys].reverse();
  orderedKeys.forEach((subkey, index) => {
    const round = index + 1;
    const keyRound = direction === 'encrypt' ? round : 17 - round;
    const stateBeforeRound = [...left, ...right];
    const leftHex = bitsToHex(left);
    const rightHex = bitsToHex(right);
    const subkeyHex = bitsToHex(subkey);
    logger.log({
      type: 'round',
      description: `Round ${round} of 16 begins with L${round - 1} and R${round - 1}; ${direction === 'encrypt' ? `use K${keyRound}` : `use K${keyRound} in reverse order`}.`,
      inputs: { round, keyRound, left: leftHex, right: rightHex, subkey: subkeyHex },
      outputs: { state: bitsToHex(stateBeforeRound), left: leftHex, right: rightHex },
    });

    const expandedRight = permute(right, E);
    const mixed = xorBits(expandedRight, subkey);
    logger.log({
      type: 'operation',
      description: 'Expansion E turns R into 48 bits; XOR mixes in this round’s 48-bit subkey.',
      inputs: { right: rightHex, expansion: 'E', subkey: subkeyHex },
      outputs: { expandedRight: bitsToHex(expandedRight), xorResult: bitsToHex(mixed), state: bitsToHex(stateBeforeRound) },
    });

    const substitution = substituteSBoxes(mixed);
    logger.log({
      type: 'operation',
      description: 'Eight S-boxes each map one 6-bit group to 4 bits, reducing 48 bits to 32.',
      inputs: { xorResult: bitsToHex(mixed) },
      outputs: { sboxResult: bitsToHex(substitution.output), boxes: substitution.boxes, state: bitsToHex(stateBeforeRound) },
    });

    const fResult = permute(substitution.output, P);
    logger.log({
      type: 'permutation',
      description: 'Permutation P rearranges the 32 S-box output bits to form f(R, K).',
      inputs: { sboxResult: bitsToHex(substitution.output), permutation: 'P' },
      outputs: { fResult: bitsToHex(fResult), state: bitsToHex(stateBeforeRound) },
    });

    const nextLeft = right;
    const nextRight = xorBits(left, fResult);
    const nextState = [...nextLeft, ...nextRight];
    logger.log({
      type: 'round',
      description: `Feistel update: L${round} = R${round - 1}; R${round} = L${round - 1} XOR f(R${round - 1}, K${keyRound}).`,
      inputs: { left: leftHex, right: rightHex, fResult: bitsToHex(fResult) },
      outputs: { left: bitsToHex(nextLeft), right: bitsToHex(nextRight), state: bitsToHex(nextState) },
      diffs: stateDiffs(stateBeforeRound, nextState),
    });
    left = nextLeft;
    right = nextRight;
  });

  const swapped = [...right, ...left];
  logger.log({
    type: 'operation',
    description: 'After round 16, swap the halves to form R16 || L16 before the final permutation.',
    inputs: { left16: bitsToHex(left), right16: bitsToHex(right) },
    outputs: { state: bitsToHex(swapped) },
  });

  const outputBits = permute(swapped, FP);
  const output = bitsToBytes(outputBits);
  logger.log({
    type: 'permutation',
    description: `Final permutation (FP) reorders the swapped state into the ${direction === 'encrypt' ? 'ciphertext' : 'plaintext'} block.`,
    inputs: { permutation: 'FP', stateBefore: bitsToHex(swapped) },
    outputs: { state: bitsToHex(outputBits), blockHex: bytesToHex(output), block: blockNumber },
  });
  return output;
}

export function encryptDes(key: Uint8Array, message: Uint8Array, logger: Logger): Uint8Array {
  const roundKeys = getRoundKeys(key, logger);
  const paddingLength = 8 - (message.length % 8);
  const padded = new Uint8Array(message.length + paddingLength);
  padded.set(message);
  padded.fill(paddingLength, message.length);
  logger.log({
    type: 'padding',
    description: `PKCS#7 adds ${paddingLength} byte${paddingLength === 1 ? '' : 's'} so the message fits complete 64-bit blocks.`,
    inputs: { messageBytes: message.length, messageHex: bytesToHex(message) },
    outputs: { paddingLength, paddedHex: bytesToHex(padded), blockCount: padded.length / 8 },
  });

  const encryptedBlocks: Uint8Array[] = [];
  for (let offset = 0; offset < padded.length; offset += 8) {
    encryptedBlocks.push(processBlock(padded.slice(offset, offset + 8), roundKeys, 'encrypt', offset / 8 + 1, logger));
  }
  const ciphertext = new Uint8Array(encryptedBlocks.length * 8);
  encryptedBlocks.forEach((block, index) => ciphertext.set(block, index * 8));
  logger.log({
    type: 'final',
    description: 'DES encryption complete. The result is ciphertext only; DES does not add authentication.',
    outputs: { ciphertextHex: bytesToHex(ciphertext), ciphertextBytes: ciphertext.length, blockCount: encryptedBlocks.length },
  });
  return ciphertext;
}

export function decryptDes(key: Uint8Array, ciphertext: Uint8Array, logger: Logger): Uint8Array {
  if (key.length !== 8) throw new RangeError('DES key must be exactly 8 bytes (16 hexadecimal characters).');
  if (ciphertext.length === 0 || ciphertext.length % 8 !== 0) {
    throw new RangeError('Ciphertext must contain one or more complete 8-byte DES blocks.');
  }

  const roundKeys = getRoundKeys(key, logger);
  const decryptedBlocks: Uint8Array[] = [];
  for (let offset = 0; offset < ciphertext.length; offset += 8) {
    decryptedBlocks.push(processBlock(ciphertext.slice(offset, offset + 8), roundKeys, 'decrypt', offset / 8 + 1, logger));
  }
  const padded = new Uint8Array(decryptedBlocks.length * 8);
  decryptedBlocks.forEach((block, index) => padded.set(block, index * 8));

  const paddingLength = padded[padded.length - 1];
  if (paddingLength < 1 || paddingLength > 8 || padded.slice(-paddingLength).some((byte) => byte !== paddingLength)) {
    throw new Error('Invalid padding. Check the DES key and ciphertext.');
  }
  const plaintext = padded.slice(0, padded.length - paddingLength);
  logger.log({
    type: 'padding',
    description: `PKCS#7 removes ${paddingLength} padding byte${paddingLength === 1 ? '' : 's'} after decryption.`,
    inputs: { paddedHex: bytesToHex(padded), paddingLength },
    outputs: { plaintextHex: bytesToHex(plaintext), plaintextBytes: plaintext.length },
  });
  logger.log({
    type: 'final',
    description: 'DES decryption complete. DES does not authenticate whether the ciphertext was changed.',
    outputs: { plaintextHex: bytesToHex(plaintext), plaintextBytes: plaintext.length, blockCount: decryptedBlocks.length },
  });
  return plaintext;
}