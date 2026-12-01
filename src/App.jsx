import { Columns3, Filter } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/DataTable';
import { DatasetSummary } from '@/components/DatasetSummary';
import { FileDropzone } from '@/components/FileDropzone';
import { FilterBar } from '@/components/FilterBar';
import { StatStrip } from '@/components/StatStrip';
import { useDataset } from '@/hooks/useDataset';

function App() {
  const {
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
    setSearch,
    setPage,
    toggleSort
  } = useDataset();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container flex h-16 items-center justify-between px-4">
          <a className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground" href="/" aria-label="ShelfScopes home">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <Columns3 size={18} strokeWidth={2.2} />
            </span>
            <span>Shelf<span className="font-normal text-muted-foreground">Scopes</span></span>
          </a>
          <div className="flex items-center gap-5 text-xs text-muted-foreground">
            <span className="hidden items-center gap-2 sm:flex"><span className="size-2 rounded-full bg-emerald-500" />Files stay in your browser</span>
            <a className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-foreground" href="#how-it-works">
              How it works
            </a>
          </div>
        </div>
      </header>

      <main className="container px-4 pb-8 pt-12">
        <section className="mb-8 space-y-3">
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] text-amber-600">
            <span className="h-px w-5 bg-amber-600" /> CSV WORKSPACE
          </div>
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Make sense of your <span className="text-primary">data.</span>
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Bring your CSV to life. Explore every row, then filter down to exactly what you need.
          </p>
        </section>

        {!dataset ? (
          <FileDropzone loading={loading} error={error} onImportFile={importFile} onLoadSample={loadSample} />
        ) : (
          <>
            <DatasetSummary dataset={dataset} columnCount={columns.length} error={error} onReset={reset} />

            <StatStrip
              totalRows={rows.length}
              columnCount={columns.length}
              filteredCount={filteredRows.length}
              activeFilters={activeFilters}
            />

            <Card className="overflow-hidden">
              <CardHeader className="space-y-0 px-5 py-5">
                <CardTitle className="flex items-center gap-2 text-base">Data explorer<span className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/10" /></CardTitle>
                <CardDescription className="mt-1.5 text-xs">Browse your records and build filters to refine the results.</CardDescription>
              </CardHeader>

              <CardContent className="px-4 pb-4 pt-0 sm:px-5">
                <FilterBar
                  columns={columns}
                  types={types}
                  filters={filters}
                  activeFilters={activeFilters}
                  search={search}
                  onAddFilter={addFilter}
                  onUpdateFilter={updateFilter}
                  onChangeColumn={changeColumn}
                  onRemoveFilter={removeFilter}
                  onClearFilters={clearFilters}
                  onSearchChange={setSearch}
                />

                <DataTable
                  columns={columns}
                  types={types}
                  visibleRows={visibleRows}
                  sort={sort}
                  onToggleSort={toggleSort}
                  page={page}
                  pageCount={pageCount}
                  filteredCount={filteredRows.length}
                  totalCount={rows.length}
                  onPageChange={setPage}
                />
              </CardContent>
            </Card>
          </>
        )}

        <section id="how-it-works" className="mt-6 flex items-start gap-3 rounded-lg border bg-card px-4 py-3.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary"><Filter size={15} /></span>
          <div>
            <p className="text-xs font-medium">Built for quick discovery</p>
            <p className="mt-1 text-xs text-muted-foreground">Combine column filters with a global search. Sort any column to spot patterns in your data.</p>
          </div>
        </section>
        <footer className="mt-8 flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-2 font-semibold text-foreground"><span className="grid size-5 place-items-center rounded bg-primary/10 text-[10px] text-primary">S</span> ShelfScopes</span>
          <span>Simple tools for clearer data.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
