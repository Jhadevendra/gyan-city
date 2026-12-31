import type { ReactNode } from 'react';
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react';
import { api, jsonBody, photoUrl } from '../data/api';

export type Run = (work: () => Promise<unknown>) => Promise<boolean>;
export type Status = 'pending' | 'approved' | 'rejected';

export const Avatar = ({ photo, name }: { photo?: string; name: string }) => photo
  ? <img src={photoUrl(photo)} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
  : <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-alpineTeal/15 font-bold text-alpineTeal">{name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()}</span>;

const tones: Record<string, [string, string]> = {
  pending: ['Pending', 'bg-amber-100 text-amber-800'], approved: ['Approved', 'bg-green-100 text-green-800'],
  rejected: ['Declined', 'bg-red-100 text-red-800'], hidden: ['Hidden', 'bg-slate-200 text-slate-700'],
};
export const Badge = ({ status }: { status: string }) => <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${tones[status][1]}`}>{tones[status][0]}</span>;

export const card = 'rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm';
export const btn = 'rounded-lg px-4 py-2 text-sm font-bold transition-colors disabled:opacity-40';
export const blue = `${btn} bg-emeraldBrand-500 text-onbrand hover:bg-emeraldBrand-600`;
export const green = `${btn} bg-green-600 text-white hover:bg-green-700`;
export const plain = `${btn} border border-slate-300 text-slate-700 hover:bg-slate-100`;
export const danger = `${btn} border border-red-200 text-red-700 hover:bg-red-50`;
export const input = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900';

export const Title = ({ children, note }: { children: ReactNode; note: string }) => (
  <div className="mb-6"><h1 className="text-3xl !text-slate-900">{children}</h1><p className="mt-2 text-slate-500">{note}</p></div>
);
export const Empty = ({ children }: { children: ReactNode }) => <p className={`${card} p-8 text-center text-slate-500`}>{children}</p>;

export function Filter({ value, onChange, rows }: { value: string; onChange: (v: string) => void; rows: { status: string }[] }) {
  return (
    <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
      {([['pending', 'Pending'], ['approved', 'Approved'], ['rejected', 'Declined'], ['all', 'All']] as const).map(([id, label]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)} className={value === id ? blue : plain}>
          {label} ({id === 'all' ? rows.length : rows.filter((r) => r.status === id).length})
        </button>
      ))}
    </div>
  );
}

export function exportCsv<T extends object>(file: string, rows: T[], keys: (keyof T & string)[]) {
  // A leading = + - @ would be run as a formula by spreadsheet programs.
  const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  const csv = [keys.join(','), ...rows.map((r) => keys.map((k) => cell(String(r[k]))).join(','))].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv' }));
  a.download = file;
  a.click();
  URL.revokeObjectURL(a.href);
}

/** A list that can be reordered by dragging the handle or with the arrow buttons. */
export function SortList<T extends { id: string }>({ items, url, extra = {}, run, label, render }: {
  items: T[]; url: string; extra?: object; run: Run; label: (item: T) => string; render: (item: T) => ReactNode;
}) {
  const move = (from: number, to: number) => {
    if (from < 0 || to < 0 || to >= items.length || from === to) return;
    const ids = items.map((x) => x.id);
    ids.splice(to, 0, ...ids.splice(from, 1));
    run(() => api(url, jsonBody({ ...extra, ids })));
  };
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={item.id} onDragOver={(e) => e.preventDefault()} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3"
          onDrop={(e) => { e.preventDefault(); move(items.findIndex((x) => x.id === e.dataTransfer.getData('text/plain')), i); }}>
          <span draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', item.id)} className="mt-4 cursor-grab text-slate-400" title="Drag to reorder"><GripVertical aria-hidden className="h-5 w-5" /></span>
          <div className="min-w-0 flex-1">{render(item)}</div>
          <div className="flex flex-col">
            <button type="button" aria-label={`Move ${label(item)} up`} disabled={i === 0} className="p-1 disabled:opacity-25" onClick={() => move(i, i - 1)}><ArrowUp className="h-4 w-4" /></button>
            <button type="button" aria-label={`Move ${label(item)} down`} disabled={i === items.length - 1} className="p-1 disabled:opacity-25" onClick={() => move(i, i + 1)}><ArrowDown className="h-4 w-4" /></button>
          </div>
        </li>
      ))}
    </ul>
  );
}
