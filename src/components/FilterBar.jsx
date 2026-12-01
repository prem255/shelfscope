import { Filter, Plus, Search, SlidersHorizontal, Table2, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { operatorsFor } from '@/lib/dataTypes';

export function FilterBar({
  columns,
  types,
  filters,
  activeFilters,
  search,
  onAddFilter,
  onUpdateFilter,
  onChangeColumn,
  onRemoveFilter,
  onClearFilters,
  onSearchChange
}) {
  return (
    <>
      <div className="mb-3 rounded-lg border bg-muted/20">
        <div className="flex min-h-11 items-center justify-between gap-2 border-b px-3">
          <div className="flex items-center gap-2 text-sm font-medium">
            <SlidersHorizontal size={15} className="text-muted-foreground" /> Filters
            {activeFilters > 0 && <Badge variant="secondary" className="h-5 px-1.5 font-mono text-[10px]">{activeFilters}</Badge>}
          </div>
          <div className="flex items-center gap-2">
            {filters.length > 0 && (
              <Button variant="ghost" size="sm" className="h-8 px-2 text-xs text-muted-foreground" onClick={onClearFilters}>
                Clear all
              </Button>
            )}
            <Button size="sm" className="h-8" onClick={onAddFilter}><Plus size={14} /> Add filter</Button>
          </div>
        </div>
        {filters.length === 0 ? (
          <div className="flex min-h-12 flex-wrap items-center gap-2 px-3 text-xs text-muted-foreground">
            <Filter size={14} /><span className="font-medium">No filters yet</span>
            <span className="text-muted-foreground/75">Add a filter to narrow your results.</span>
          </div>
        ) : (
          <div className="space-y-2 p-3">
            {filters.map((filter, index) => {
              const type = types[filter.column] ?? 'text';
              const operators = operatorsFor(type);
              const isEmptyOperator = filter.operator === 'isEmpty' || filter.operator === 'isNotEmpty';
              const inputType = type === 'number' ? 'number' : type === 'date' ? 'date' : 'text';
              return (
                <div className="grid grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,1fr)_2rem] items-center gap-2 md:grid-cols-[3rem_minmax(9rem,1fr)_minmax(9rem,1fr)_minmax(9rem,1fr)_2rem]" key={filter.id}>
                  <span className="text-xs text-muted-foreground">{index === 0 ? 'Where' : 'And'}</span>
                  <Select value={filter.column} onValueChange={(column) => onChangeColumn(filter.id, column)}>
                    <SelectTrigger aria-label="Column" className="h-9 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {columns.map((column) => <SelectItem key={column} value={column}>{column}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Select value={filter.operator} onValueChange={(operator) => onUpdateFilter(filter.id, { operator, value: '' })}>
                    <SelectTrigger aria-label="Condition" className="h-9 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {operators.map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
                      <SelectItem value="isEmpty">is empty</SelectItem>
                      <SelectItem value="isNotEmpty">is not empty</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    className="col-start-2 h-9 text-xs md:col-auto"
                    type={inputType}
                    value={filter.value}
                    onChange={(event) => onUpdateFilter(filter.id, { value: event.target.value })}
                    placeholder={type === 'number' ? 'Enter a number…' : type === 'date' ? 'Choose a date…' : type === 'boolean' ? 'true or false…' : 'Type a value…'}
                    disabled={isEmptyOperator}
                    aria-label="Filter value"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="col-start-4 row-span-2 size-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive md:col-auto md:row-span-1"
                    onClick={() => onRemoveFilter(filter.id)}
                    aria-label="Remove filter"
                  >
                    <X size={15} />
                  </Button>
                </div>
              );
            })}
            <div className="flex items-center gap-2 pl-10 pt-1 text-[11px] text-muted-foreground">
              <span className="h-px w-4 bg-border" />All conditions must match
              <Badge variant="secondary" className="h-5 px-1.5 text-[9px]">AND</Badge>
            </div>
          </div>
        )}
      </div>

      <div className="flex h-11 items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground"><Table2 size={15} /> Table view</div>
        <div className="relative w-full max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="h-9 pl-9 pr-9 text-xs"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search all columns…"
            aria-label="Search all columns"
          />
          {search && (
            <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 size-7 -translate-y-1/2 text-muted-foreground" onClick={() => onSearchChange('')} aria-label="Clear search">
              <X size={14} />
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
