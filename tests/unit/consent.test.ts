import { expect, test } from 'vitest';
import { readChoice, saveChoice } from '../../src/scripts/consent';

const memory = () => {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  } as unknown as Storage;
};

test('keeps both choices', () => {
  const storage = memory();
  for (const choice of ['granted', 'denied'] as const) {
    saveChoice(choice, storage);
    expect(readChoice(storage)).toBe(choice);
  }
});

test('ignores an unknown value', () => {
  const storage = memory();
  storage.setItem('consent', 'maybe');
  expect(readChoice(storage)).toBeNull();
});

test('never throws when storage is blocked', () => {
  const blocked = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } } as unknown as Storage;
  expect(() => saveChoice('granted', blocked)).not.toThrow();
  expect(readChoice(blocked)).toBeNull();
  expect(readChoice()).toBeNull();
});
