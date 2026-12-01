import { describe, expect, it } from 'vitest';
import { compareRows, compareValue, inferType, operatorsFor } from './dataTypes';

function rowsOf(column, values) {
  return values.map((value, rowIndex) => ({ rowIndex, values: { [column]: value } }));
}

describe('inferType', () => {
  it('detects numbers', () => {
    expect(inferType(rowsOf('qty', ['1', '2', '3.5']), 'qty')).toBe('number');
  });

  it('detects booleans', () => {
    expect(inferType(rowsOf('flag', ['true', 'false', 'TRUE']), 'flag')).toBe('boolean');
  });

  it('detects dates', () => {
    expect(inferType(rowsOf('when', ['2024-01-01', '2024-02-15']), 'when')).toBe('date');
  });

  it('falls back to text when values are mixed', () => {
    expect(inferType(rowsOf('mixed', ['1', 'two', '3']), 'mixed')).toBe('text');
  });

  it('falls back to text when there are no values', () => {
    expect(inferType(rowsOf('empty', ['', null]), 'empty')).toBe('text');
  });
});

describe('operatorsFor', () => {
  it('returns relational operators for number and date columns', () => {
    const keys = operatorsFor('number').map(([key]) => key);
    expect(keys).toEqual(['equals', 'notEquals', 'greater', 'greaterOrEqual', 'less', 'lessOrEqual']);
    expect(operatorsFor('date').map(([key]) => key)).toEqual(keys);
  });

  it('returns equality operators for boolean columns', () => {
    expect(operatorsFor('boolean').map(([key]) => key)).toEqual(['equals', 'notEquals']);
  });

  it('returns text operators for text columns', () => {
    expect(operatorsFor('text').map(([key]) => key)).toEqual([
      'contains', 'notContains', 'equals', 'notEquals', 'startsWith', 'endsWith'
    ]);
  });
});

describe('compareValue', () => {
  it('treats isEmpty/isNotEmpty the same across types', () => {
    expect(compareValue('', { operator: 'isEmpty' }, 'text')).toBe(true);
    expect(compareValue(null, { operator: 'isEmpty' }, 'number')).toBe(true);
    expect(compareValue('5', { operator: 'isNotEmpty' }, 'number')).toBe(true);
  });

  it('compares numbers', () => {
    expect(compareValue('10', { operator: 'greater', value: '5' }, 'number')).toBe(true);
    expect(compareValue('10', { operator: 'less', value: '5' }, 'number')).toBe(false);
  });

  it('treats non-numeric comparisons as false', () => {
    expect(compareValue('abc', { operator: 'equals', value: '5' }, 'number')).toBe(false);
  });

  it('compares dates', () => {
    expect(compareValue('2024-02-01', { operator: 'greater', value: '2024-01-01' }, 'date')).toBe(true);
  });

  it('compares booleans case-insensitively', () => {
    expect(compareValue('TRUE', { operator: 'equals', value: 'true' }, 'boolean')).toBe(true);
    expect(compareValue('TRUE', { operator: 'notEquals', value: 'true' }, 'boolean')).toBe(false);
  });

  it('compares text with contains/startsWith/endsWith', () => {
    expect(compareValue('Shampoo', { operator: 'contains', value: 'amp' }, 'text')).toBe(true);
    expect(compareValue('Shampoo', { operator: 'startsWith', value: 'sh' }, 'text')).toBe(true);
    expect(compareValue('Shampoo', { operator: 'endsWith', value: 'poo' }, 'text')).toBe(true);
    expect(compareValue('Shampoo', { operator: 'notContains', value: 'amp' }, 'text')).toBe(false);
  });

  it('returns false for null raw values outside empty checks', () => {
    expect(compareValue(null, { operator: 'equals', value: 'x' }, 'text')).toBe(false);
  });
});

describe('compareRows', () => {
  const row = (value) => ({ values: { n: value } });

  it('sorts numbers ascending and descending', () => {
    expect(compareRows(row('1'), row('2'), 'n', 'number', 'asc')).toBeLessThan(0);
    expect(compareRows(row('1'), row('2'), 'n', 'number', 'desc')).toBeGreaterThan(0);
  });

  it('sorts text with natural/numeric ordering', () => {
    expect(compareRows(row('item2'), row('item10'), 'n', 'text', 'asc')).toBeLessThan(0);
  });
});
