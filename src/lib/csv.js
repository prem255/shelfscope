import Papa from 'papaparse';

export const MAX_FILE_SIZE = 10 * 1024 * 1024;

export function isCsvFile(file) {
  return file.name.toLocaleLowerCase().endsWith('.csv');
}

export function parseCsv(contents) {
  const result = Papa.parse(contents, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: (header) => header.trim()
  });
  if (result.errors.length) {
    throw new Error(`Could not read CSV: ${result.errors[0].message}`);
  }

  const columns = result.meta.fields ?? [];
  if (!columns.length || columns.some((column) => !column)) {
    throw new Error('The CSV must have a non-empty header row.');
  }
  if (!result.data.length) {
    throw new Error('The CSV does not contain any data rows.');
  }

  return {
    columns,
    rows: result.data.map((values, rowIndex) => ({ rowIndex, values }))
  };
}
