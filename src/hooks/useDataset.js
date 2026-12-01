import { useMemo, useState } from 'react';
import { isCsvFile, parseCsv, MAX_FILE_SIZE } from '@/lib/csv';
import { compareRows, compareValue, inferType, operatorsFor } from '@/lib/dataTypes';

export const PAGE_SIZE = 25;

export function useDataset() {
  const [dataset, setDataset] = useState(null);
  const [rows, setRows] = useState([]);
  const [filters, setFilters] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const columns = dataset?.columns ?? [];
  const types = useMemo(
    () => Object.fromEntries(columns.map((column) => [column, inferType(rows, column)])),
    [columns, rows]
  );

  const filteredRows = useMemo(() => {
    let result = rows.filter((row) => {
      const matchesSearch = !search || columns.some((column) =>
        String(row.values[column] ?? '').toLocaleLowerCase().includes(search.toLocaleLowerCase())
      );
      if (!matchesSearch) return false;
      return filters.every((filter) => {
        if (!filter.column) return true;
        if (filter.operator !== 'isEmpty' && filter.operator !== 'isNotEmpty' && filter.value === '') return true;
        return compareValue(row.values[filter.column], filter, types[filter.column]);
      });
    });

    if (sort) {
      result = [...result].sort((a, b) => compareRows(a, b, sort.column, types[sort.column], sort.direction));
    }
    return result;
  }, [rows, columns, search, filters, sort, types]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const visibleRows = filteredRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const activeFilters = filters.filter((filter) => filter.column && (
    filter.operator === 'isEmpty' || filter.operator === 'isNotEmpty' || filter.value !== ''
  )).length;

  function loadParsed(contents, name) {
    const { columns: parsedColumns, rows: parsedRows } = parseCsv(contents);
    setDataset({ name, columns: parsedColumns, rowCount: parsedRows.length });
    setRows(parsedRows);
    setFilters([]);
    setSearch('');
    setSort(null);
    setPage(1);
  }

  async function importFile(file) {
    if (!file) return;
    if (!isCsvFile(file)) {
      setError('That file is not a CSV. Choose a .csv file to continue.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError('CSV files must be 10 MB or smaller.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      loadParsed(await file.text(), file.name);
    } catch (uploadError) {
      setError(uploadError.message || 'The CSV could not be read.');
    } finally {
      setLoading(false);
    }
  }

  async function loadSample() {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/sample/shampoo_share_of_shelf.csv');
      if (!response.ok) throw new Error('The sample CSV could not be found.');
      loadParsed(await response.text(), 'shampoo_share_of_shelf.csv');
    } catch (sampleError) {
      setError(sampleError.message || 'Could not load the sample CSV.');
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setDataset(null);
    setRows([]);
    setFilters([]);
    setError('');
  }

  function addFilter() {
    const column = columns[0] ?? '';
    const type = types[column] ?? 'text';
    const operator = operatorsFor(type)[0][0];
    setFilters((current) => [...current, { id: crypto.randomUUID(), column, operator, value: '' }]);
    setPage(1);
  }

  function updateFilter(id, updates) {
    setFilters((current) => current.map((filter) => filter.id === id ? { ...filter, ...updates } : filter));
    setPage(1);
  }

  function changeColumn(id, column) {
    const type = types[column] ?? 'text';
    updateFilter(id, { column, operator: operatorsFor(type)[0][0], value: '' });
  }

  function removeFilter(id) {
    setFilters((current) => current.filter((filter) => filter.id !== id));
    setPage(1);
  }

  function clearFilters() {
    setFilters([]);
    setPage(1);
  }

  function updateSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function toggleSort(column) {
    setSort((current) => current?.column === column
      ? { column, direction: current.direction === 'asc' ? 'desc' : 'asc' }
      : { column, direction: 'asc' });
    setPage(1);
  }

  return {
    dataset,
    columns,
    types,
    rows,
    filters,
    search,
    sort,
    page,
    pageCount,
    loading,
    error,
    filteredRows,
    visibleRows,
    activeFilters,
    importFile,
    loadSample,
    reset,
    addFilter,
    updateFilter,
    changeColumn,
    removeFilter,
    clearFilters,
    setSearch: updateSearch,
    setPage,
    toggleSort
  };
}
