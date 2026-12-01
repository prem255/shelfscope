function Stat({ label, value, tone = 'text-foreground' }) {
  return (
    <div className="rounded-md border bg-card px-3 py-2.5">
      <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={`mt-1 font-mono text-xl font-semibold tabular-nums ${tone}`}>{value}</p>
    </div>
  );
}

export function StatStrip({ totalRows, columnCount, filteredCount, activeFilters }) {
  return (
    <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Stat label="Total records" value={totalRows.toLocaleString()} />
      <Stat label="Columns" value={columnCount} />
      <Stat label="Filtered rows" value={filteredCount.toLocaleString()} tone="text-primary" />
      <Stat label="Active filters" value={activeFilters} tone="text-amber-600" />
    </div>
  );
}
