import { useState, type FormEvent } from 'react';
import { api, type AdminData } from '../data/api';
import { agendaDays } from '../data/icgcetData';
import { Modal } from '../components/ui';
import { Avatar, Badge, SortList, Title, blue, card, danger, plain, type Run } from './shared';

export type Kind = 'speakers' | 'sessions' | 'sponsors';
interface Field { name: string; label: string; required?: boolean; options?: { value: string; label: string }[] }
type Item = { id: string; visible?: boolean; photo?: string } & Record<string, unknown>;

const same = (values: string[]) => values.map((v) => ({ value: v, label: v }));
const config: Record<Kind, { title: string; note: string; add: string; photo?: string; fields: Field[] }> = {
  speakers: {
    title: 'Speakers', add: 'Add speaker', photo: 'Portrait', note: 'Upcoming speakers and guests shown on the Speakers and Home pages.',
    fields: [{ name: 'name', label: 'Name', required: true }, { name: 'org', label: 'Affiliation', required: true }, { name: 'brief', label: 'Brief / talk title' }, { name: 'url', label: 'Profile link' }],
  },
  sessions: {
    title: 'Sessions', add: 'Add session', note: 'The agenda shown on the Home and Schedule pages.',
    fields: [{ name: 'day', label: 'Day', options: agendaDays.map((d) => ({ value: d.id, label: d.label })) }, { name: 'slot', label: 'Time', required: true }, { name: 'type', label: 'Type', options: same(['Keynote', 'Session', 'Networking', 'Break', 'Lunch']) }, { name: 'title', label: 'Title', required: true }, { name: 'detail', label: 'Details' }],
  },
  sponsors: {
    title: 'Sponsors', add: 'Add sponsor', photo: 'Logo', note: 'Sponsors and partners shown on the website.',
    fields: [{ name: 'name', label: 'Name', required: true }, { name: 'url', label: 'Website' }],
  },
};

function ItemForm({ kind, item, run, onDone }: { kind: Kind; item: Item | null; run: Run; onDone: () => void }) {
  const { fields, photo } = config[kind];
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set('visible', String(data.get('visible') === 'on'));
    data.set('removePhoto', String(data.get('removePhoto') === 'on'));
    if (photo && !(data.get('photo') as File).size) data.delete('photo');
    if (await run(() => api(`/admin/${kind}${item ? `/${item.id}` : ''}`, { method: item ? 'PUT' : 'POST', body: data }))) onDone();
  };
  return (
    <form onSubmit={submit} className="space-y-3">
      {fields.map((f) => (
        <label key={f.name} className="block text-sm font-bold">{f.label}
          {f.options
            ? <select name={f.name} className="field" defaultValue={String(item?.[f.name] ?? f.options[0].value)}>{f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
            : <input name={f.name} required={f.required} className="field" defaultValue={String(item?.[f.name] ?? '')} />}
        </label>
      ))}
      {photo && <label className="block text-sm font-bold">{photo} (up to 5 MB)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="mt-1 block text-sm" /></label>}
      {photo && item?.photo && <label className="flex gap-2 text-sm"><input type="checkbox" name="removePhoto" />Remove the current image</label>}
      <label className="flex gap-2 text-sm"><input type="checkbox" name="visible" defaultChecked={item?.visible ?? true} />Show on the website</label>
      <button className="btn-primary w-full">Save</button>
    </form>
  );
}

export default function ContentPanel({ kind, data, run }: { kind: Kind; data: AdminData; run: Run }) {
  const [editing, setEditing] = useState<Item | 'new' | null>(null);
  const { title, note, add, photo } = config[kind];
  const items = data[kind] as unknown as Item[];
  const name = (x: Item) => String(x.name ?? x.title);
  const groups = kind === 'sessions' ? agendaDays.map((d) => ({ label: d.label, items: items.filter((x) => x.day === d.id) })) : [{ label: '', items }];
  return (
    <>
      <Title note={note}>{title}</Title>
      <button type="button" className={`${blue} mb-5`} onClick={() => setEditing('new')}>{add}</button>
      <div className="space-y-5">
        {groups.map((g) => (
          <section key={g.label} className={`${card} p-5`}>
            {g.label && <h2 className="mb-4 !text-lg !text-slate-900">{g.label}</h2>}
            <SortList items={g.items} url={`/admin/reorder/${kind}`} run={run} label={name} render={(x) => (
              <div className="flex flex-wrap items-center gap-3">
                {photo && <Avatar photo={x.photo} name={name(x)} />}
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900">{name(x)}</p>
                  <p className="break-words text-sm text-slate-500">{kind === 'sessions' ? `${x.slot} · ${x.type}${x.detail ? ` · ${x.detail}` : ''}` : String(kind === 'speakers' ? x.org : x.url)}</p>
                </div>
                {!x.visible && <Badge status="hidden" />}
                <button type="button" className={plain} onClick={() => setEditing(x)}>Edit</button>
                <button type="button" className={danger} onClick={() => window.confirm(`Delete ${name(x)}?`) && run(() => api(`/admin/${kind}/${x.id}`, { method: 'DELETE' }))}>Delete</button>
              </div>
            )} />
          </section>
        ))}
      </div>
      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === 'new' ? add : `Edit ${title.toLowerCase().slice(0, -1)}`}>
        {editing !== null && <ItemForm key={editing === 'new' ? 'new' : editing.id} kind={kind} item={editing === 'new' ? null : editing} run={run} onDone={() => setEditing(null)} />}
      </Modal>
    </>
  );
}
