import { describe, expect, it } from 'vitest';
import { isCsvFile, parseCsv } from './csv';

describe('isCsvFile', () => {
  it('accepts .csv regardless of case', () => {
    expect(isCsvFile({ name: 'data.CSV' })).toBe(true);
  });

  it('rejects other extensions', () => {
    expect(isCsvFile({ name: 'data.xlsx' })).toBe(false);
  });
});

describe('parseCsv', () => {
  it('parses header row and data rows', () => {
    const { columns, rows } = parseCsv('name,qty\nSoap,3\nShampoo,5\n');
    expect(columns).toEqual(['name', 'qty']);
    expect(rows).toHaveLength(2);
    expect(rows[0].values).toEqual({ name: 'Soap', qty: '3' });
  });

  it('trims header whitespace', () => {
    const { columns } = parseCsv(' name , qty \nSoap,3\n');
    expect(columns).toEqual(['name', 'qty']);
  });

  it('throws on an empty header cell', () => {
    expect(() => parseCsv('name,,qty\nSoap,x,3\n')).toThrow('non-empty header row');
  });

  it('auto-renames duplicate header names instead of failing', () => {
    const { columns, rows } = parseCsv('name,name\nSoap,Soap\n');
    expect(columns).toEqual(['name', 'name_1']);
    expect(rows[0].values).toEqual({ name: 'Soap', name_1: 'Soap' });
  });

  it('throws when there are no data rows', () => {
    expect(() => parseCsv('name,qty\n')).toThrow('does not contain any data rows');
  });
});
