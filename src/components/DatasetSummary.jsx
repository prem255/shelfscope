import { Check, FileSpreadsheet, RotateCcw, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function DatasetSummary({ dataset, columnCount, error, onReset }) {
  return (
    <>
      <Card className="mb-4">
        <CardContent className="flex min-h-[76px] items-center justify-between gap-3 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><FileSpreadsheet size={19} /></span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium" title={dataset.name}>{dataset.name}</p>
              <p className="mt-1 font-mono text-[11px] tracking-tight text-muted-foreground">
                {dataset.rowCount.toLocaleString()} records <span className="mx-1.5">·</span> {columnCount} columns
              </p>
            </div>
            <Badge variant="secondary" className="hidden shrink-0 gap-1 border-0 bg-primary/10 text-primary sm:inline-flex">
              <Check size={12} /> Loaded
            </Badge>
          </div>
          <Button variant="outline" size="sm" onClick={onReset}>
            <RotateCcw size={14} /> New file
          </Button>
        </CardContent>
      </Card>

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-md border border-destructive/20 bg-destructive/5 px-3 py-2 text-xs text-destructive" role="alert">
          <X size={14} />{error}
        </div>
      )}
    </>
  );
}
