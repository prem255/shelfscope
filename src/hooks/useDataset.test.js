import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useDataset } from './useDataset';

const CSV = 'name,qty\nSoap,3\nShampoo,12\nConditioner,7\n';

function makeFile(contents, name = 'data.csv') {
  return { name, size: contents.length, text: async () => contents };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useDataset', () => {
  it('loads a csv file and infers column types', async () => {
    const { result } = renderHook(() => useDataset());

    await act(async () => {
      await result.current.importFile(makeFile(CSV));
    });

    expect(result.current.dataset.name).toBe('data.csv');
    expect(result.current.columns).toEqual(['name', 'qty']);
    expect(result.current.types).toEqual({ name: 'text', qty: 'number' });
    expect(result.current.rows).toHaveLength(3);
  });

  it('rejects non-csv files', async () => {
    const { result } = renderHook(() => useDataset());

    await act(async () => {
      await result.current.importFile(makeFile('not csv', 'data.txt'));
    });

    expect(result.current.dataset).toBeNull();
    expect(result.current.error).toMatch(/not a CSV/);
  });

  it('rejects files over the size limit', async () => {
    const { result } = renderHook(() => useDataset());
    const big = { name: 'big.csv', size: 11 * 1024 * 1024, text: async () => CSV };

    await act(async () => {
      await result.current.importFile(big);
    });

    expect(result.current.error).toMatch(/10 MB/);
  });

  it('loads the bundled sample via fetch', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, text: async () => CSV })));
    const { result } = renderHook(() => useDataset());

    await act(async () => {
      await result.current.loadSample();
    });

    expect(result.current.dataset.name).toBe('shampoo_share_of_shelf.csv');
    expect(result.current.rows).toHaveLength(3);
  });

  it('filters rows by an active filter', async () => {
    const { result } = renderHook(() => useDataset());
    await act(async () => {
      await result.current.importFile(makeFile(CSV));
    });

    act(() => result.current.addFilter());
    const filterId = result.current.filters[0].id;
    act(() => result.current.updateFilter(filterId, { column: 'qty', operator: 'greater', value: '5' }));

    expect(result.current.filteredRows.map((row) => row.values.name)).toEqual(['Shampoo', 'Conditioner']);
  });

  it('narrows rows with the global search', async () => {
    const { result } = renderHook(() => useDataset());
    await act(async () => {
      await result.current.importFile(makeFile(CSV));
    });

    act(() => result.current.setSearch('sham'));

    expect(result.current.filteredRows).toHaveLength(1);
    expect(result.current.filteredRows[0].values.name).toBe('Shampoo');
  });

  it('toggles sort direction on repeated calls', async () => {
    const { result } = renderHook(() => useDataset());
    await act(async () => {
      await result.current.importFile(makeFile(CSV));
    });

    act(() => result.current.toggleSort('qty'));
    expect(result.current.filteredRows.map((row) => row.values.name)).toEqual(['Soap', 'Conditioner', 'Shampoo']);

    act(() => result.current.toggleSort('qty'));
    expect(result.current.filteredRows.map((row) => row.values.name)).toEqual(['Shampoo', 'Conditioner', 'Soap']);
  });

  it('resets back to the empty state', async () => {
    const { result } = renderHook(() => useDataset());
    await act(async () => {
      await result.current.importFile(makeFile(CSV));
    });

    act(() => result.current.reset());

    expect(result.current.dataset).toBeNull();
    expect(result.current.rows).toEqual([]);
  });
});
