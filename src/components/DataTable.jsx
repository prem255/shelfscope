import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpDown, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PAGE_SIZE } from '@/hooks/useDataset';

export function DataTable({
  columns,
  types,
  visibleRows,
  sort,
  onToggleSort,
  page,
  pageCount,
  filteredCount,
  totalCount,
  onPageChange
}) {
  return (
    <>
      <div className="max-h-[610px] overflow-auto rounded-md border">
        <Table className="whitespace-nowrap text-xs">
          <TableHeader className="sticky top-0 z-10 bg-muted/80 backdrop-blur">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-12 border-r px-4 font-mono text-[11px]">#</TableHead>
              {columns.map((column, index) => (
                <TableHead
                  className={`px-3 text-[11px] ${index < columns.length - 1 ? 'border-r' : ''} ${types[column] === 'number' ? 'text-right' : ''}`}
                  key={column}
                >
                  <button
                    className={`group inline-flex items-center gap-1.5 hover:text-foreground ${types[column] === 'number' ? 'flex-row-reverse' : ''}`}
                    onClick={() => onToggleSort(column)}
                    title={`Sort by ${column}`}
                  >
                    {column}
                    {sort?.column === column
                      ? sort.direction === 'asc' ? <ArrowDown size={12} className="text-primary" /> : <ArrowUpDown size={12} className="text-primary" />
                      : <ArrowDown size={12} className="opacity-0 group-hover:opacity-100" />}
                  </button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibleRows.map((row, index) => (
              <TableRow key={row.rowIndex ?? index}>
                <TableCell className="border-r px-4 font-mono text-[11px] tabular-nums text-muted-foreground">
                  {(page - 1) * PAGE_SIZE + index + 1}
                </TableCell>
                {columns.map((column, colIndex) => {
                  const value = row.values[column] ?? '';
                  const isNumeric = types[column] === 'number';
                  return (
                    <TableCell
                      className={`max-w-[230px] truncate px-3 text-muted-foreground ${colIndex < columns.length - 1 ? 'border-r' : ''} ${isNumeric ? 'text-right font-mono tabular-nums' : ''}`}
                      key={column}
                      title={String(value)}
                    >
                      {String(value) || <span className="text-muted-foreground/50">—</span>}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
            {visibleRows.length === 0 && (
              <TableRow>
                <TableCell className="h-40 text-center" colSpan={columns.length + 1}>
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Search size={20} />
                    <strong className="text-sm font-medium text-foreground">No matching rows</strong>
                    <span className="text-xs">Try adjusting your filters or search.</span>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <footer className="flex min-h-12 items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          Showing{' '}
          <strong className="font-mono font-medium text-foreground">
            {filteredCount ? (page - 1) * PAGE_SIZE + 1 : 0}–{Math.min(page * PAGE_SIZE, filteredCount)}
          </strong>{' '}
          of <strong className="font-mono font-medium text-foreground">{totalCount.toLocaleString()}</strong> rows
        </span>
        <div className="flex items-center gap-3">
          <span>Page <strong className="font-mono font-medium text-foreground">{page}</strong> of <strong className="font-mono font-medium text-foreground">{pageCount}</strong></span>
          <div className="flex gap-1">
            <Button variant="outline" size="icon" className="size-8" disabled={page <= 1} onClick={() => onPageChange(Math.max(1, page - 1))} aria-label="Previous page">
              <ArrowLeft size={14} />
            </Button>
            <Button variant="outline" size="icon" className="size-8" disabled={page >= pageCount} onClick={() => onPageChange(Math.min(pageCount, page + 1))} aria-label="Next page">
              <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      </footer>
    </>
  );
}
