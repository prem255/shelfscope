import { useRef, useState } from 'react';
import { ArrowRight, FileSpreadsheet, LoaderCircle, Table2, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';

export function FileDropzone({ loading, error, onImportFile, onLoadSample }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  return (
    <Card
      className={`relative flex min-h-[370px] flex-col items-center justify-center border-dashed px-5 py-9 text-center transition-colors ${dragging ? 'border-primary bg-primary/5 ring-4 ring-primary/10' : ''}`}
      onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
      onDragLeave={(event) => { event.preventDefault(); setDragging(false); }}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        onImportFile(event.dataTransfer.files[0]);
      }}
    >
      <div className="mb-4 grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
        <FileSpreadsheet size={24} strokeWidth={1.8} />
      </div>
      <CardTitle className="text-lg">Start with a CSV file</CardTitle>
      <CardDescription className="mt-2">Drop your file here, or browse to find it on your device.</CardDescription>
      <Button className="mt-5" onClick={() => inputRef.current?.click()} disabled={loading}>
        {loading ? <LoaderCircle className="animate-spin" size={16} /> : <Upload size={16} />}
        {loading ? 'Reading file…' : 'Choose a CSV file'}
      </Button>
      <span className="mt-2 font-mono text-[11px] tracking-tight text-muted-foreground">CSV · up to 10 MB</span>
      <div className="my-4 flex w-52 items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
      <Button variant="ghost" size="sm" onClick={onLoadSample} disabled={loading} className="text-primary hover:text-primary">
        <Table2 size={15} /> Try the shampoo shelf sample <ArrowRight size={14} />
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        hidden
        onChange={(event) => { onImportFile(event.target.files[0]); event.target.value = ''; }}
      />
      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-md border border-destructive/20 bg-destructive/5 px-3 py-2 text-left text-xs text-destructive" role="alert">
          <X size={14} />{error}
        </div>
      )}
    </Card>
  );
}
