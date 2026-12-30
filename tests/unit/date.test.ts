import { expect, test } from 'vitest';
import { formatMonth } from '../../src/lib/date';

test('formats a month', () => {
  expect(formatMonth('2023-10')).toBe('Oct 2023');
  expect(formatMonth(null)).toBe('Present');
});
