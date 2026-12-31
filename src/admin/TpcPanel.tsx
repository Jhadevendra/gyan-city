import { useState, type FormEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { api, jsonBody, photoUrl, type AdminData, type Application, type CommitteeMember } from '../data/api';
import { External, Modal } from '../components/ui';
import { Avatar, Badge, Empty, Filter, SortList, Title, blue, card, danger, exportCsv, green, input, plain, type Run } from './shared';

const DEFAULT_GROUP = 'Technical Programme Committee';

function ApplicationRow({ a, groups, current, run }: { a: Application; groups: string[]; current?: CommitteeMember; run: Run }) {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState(current?.group ?? DEFAULT_GROUP);
  const [brief, setBrief] = useState(current?.brief ?? '');
  const post = (action: string, data: unknown = {}) => run(() => api(`/admin/applications/${a.id}/${action}`, jsonBody(data)));
  const facts: [string, string][] = [['Expertise', a.expertise.join(', ')], ['Reviewing experience', a.experience], ['Publications', a.publications], ['Motivation', a.motivation]];
  return (
    <li className={card}>
      <div className="flex flex-wrap items-center gap-4 p-4">
        <Avatar photo={a.photo} name={a.name} />
        <div className="min-w-0 flex-1">
          <p className="font-bold text-slate-900">{a.name}</p>
          <p className="text-sm text-slate-500">{a.title} · {a.affiliation}</p>
          <p className="text-xs text-slate-400">Received {new Date(a.createdAt).toLocaleString()}</p>
        </div>
        <Badge status={a.status} />
        {a.status !== 'approved' && <button type="button" className={green} onClick={() => post('approve', { group, brief })}>Approve</button>}
        {a.status !== 'rejected' && <button type="button" className={danger} onClick={() => post('reject')}>Decline</button>}
        <button type="button" className={plain} aria-expanded={open} onClick={() => setOpen(!open)}>Details <ChevronDown aria-hidden className={`inline h-4 w-4 ${open ? 'rotate-180' : ''}`} /></button>
      </div>
      {open && (
        <div className="space-y-4 border-t border-slate-200 p-4">
          {a.photo && <a href={photoUrl(a.photo)} target="_blank" rel="noopener noreferrer"><img src={photoUrl(a.photo)} alt={`Headshot of ${a.name}`} className="h-48 rounded-xl" /></a>}
          <p className="text-sm"><a className="font-bold text-alpineTeal underline" href={`mailto:${a.email}`}>{a.email}</a></p>
          {facts.filter(([, v]) => v).map(([k, v]) => <div key={k}><p className="text-xs font-bold uppercase text-slate-400">{k}</p><p className="whitespace-pre-wrap text-sm">{v}</p></div>)}
          <p className="flex flex-wrap gap-3 text-sm">
            {([['Website', a.website], ['LinkedIn', a.linkedin], ['GitHub', a.github], ['Scholar', a.scholar]] as const).filter(([, u]) => u).map(([l, u]) => <External key={l} href={u}>{l}</External>)}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-bold">Committee to show under
              <select className={input} value={group} onChange={(e) => setGroup(e.target.value)}>{groups.map((g) => <option key={g}>{g}</option>)}</select>
            </label>
            <label className="text-sm font-bold">Brief shown on the website (optional)
              <textarea className={input} rows={3} maxLength={400} value={brief} onChange={(e) => setBrief(e.target.value)} />
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={blue} onClick={() => post('approve', { group, brief })}>{a.status === 'approved' ? 'Update listing' : 'Approve and publish'}</button>
            <button type="button" className={danger} onClick={() => window.confirm(`Permanently delete the application from ${a.name}?`) && run(() => api(`/admin/applications/${a.id}`, { method: 'DELETE' }))}>Delete</button>
          </div>
        </div>
      )}
    </li>
  );
}

function MemberForm({ member, groups, run, onDone }: { member: CommitteeMember | null; groups: string[]; run: Run; onDone: () => void }) {
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set('visible', String(data.get('visible') === 'on'));
    data.set('removePhoto', String(data.get('removePhoto') === 'on'));
    data.set('expertise', JSON.stringify(member?.expertise ?? []));
    if (!(data.get('photo') as File).size) data.delete('photo');
    const ok = await run(() => api(member ? `/admin/members/${member.id}` : '/admin/members', { method: member ? 'PUT' : 'POST', body: data }));
    if (ok) onDone();
  };
  const fields = [['name', 'Name', true], ['title', 'Title / role', false], ['org', 'Affiliation', true], ['website', 'Website', false], ['linkedin', 'LinkedIn', false], ['github', 'GitHub', false], ['scholar', 'Google Scholar', false]] as const;
  return (
    <form onSubmit={submit} className="space-y-3">
      {fields.map(([name, label, required]) => <label key={name} className="block text-sm font-bold">{label}<input name={name} required={required} defaultValue={member?.[name] ?? ''} className="field" /></label>)}
      <label className="block text-sm font-bold">Committee<select name="group" className="field" defaultValue={member?.group ?? DEFAULT_GROUP}>{groups.map((g) => <option key={g}>{g}</option>)}</select></label>
      <label className="block text-sm font-bold">Brief<textarea name="brief" rows={3} maxLength={400} defaultValue={member?.brief ?? ''} className="field" /></label>
      <label className="block text-sm font-bold">Photo (up to 5 MB)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="mt-1 block text-sm" /></label>
      {member?.photo && <label className="flex gap-2 text-sm"><input type="checkbox" name="removePhoto" />Remove the current photo</label>}
      <label className="flex gap-2 text-sm"><input type="checkbox" name="visible" defaultChecked={member?.visible ?? true} />Show on the website</label>
      <button className="btn-primary w-full">Save</button>
    </form>
  );
}

function MemberRow({ m, groups, run, onEdit }: { m: CommitteeMember; groups: string[]; run: Run; onEdit: () => void }) {
  const [open, setOpen] = useState(false);
  const moveTo = (group: string) => {
    const data = new FormData();
    Object.entries({ ...m, group }).forEach(([k, v]) => { if (k !== 'photo') data.set(k, Array.isArray(v) ? JSON.stringify(v) : String(v)); });
    run(() => api(`/admin/members/${m.id}`, { method: 'PUT', body: data }));
  };
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Avatar photo={m.photo} name={m.name} />
        <div className="min-w-0 flex-1">
          <p className="font-bold text-slate-900">{m.name}</p>
          <p className="text-sm text-slate-500">{[m.title, m.org].filter(Boolean).join(' · ')}</p>
        </div>
        <Badge status={m.visible ? 'approved' : 'hidden'} />
        <button type="button" aria-label={`Options for ${m.name}`} aria-expanded={open} className="p-2" onClick={() => setOpen(!open)}><ChevronDown className={`h-5 w-5 ${open ? 'rotate-180' : ''}`} /></button>
      </div>
      {open && (
        <div className="mt-3 flex flex-wrap items-end gap-3 border-t border-slate-200 pt-3">
          <label className="text-sm font-bold">Committee<select className={input} value={m.group} onChange={(e) => moveTo(e.target.value)}>{groups.map((g) => <option key={g}>{g}</option>)}</select></label>
          <button type="button" className={plain} onClick={onEdit}>Edit details and photo</button>
          <button type="button" className={danger} onClick={() => window.confirm(`Remove ${m.name} from the committee?`) && run(() => api(`/admin/members/${m.id}`, { method: 'DELETE' }))}>Remove</button>
        </div>
      )}
    </>
  );
}

export default function TpcPanel({ data, run }: { data: AdminData; run: Run }) {
  const [filter, setFilter] = useState('pending');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<CommitteeMember | 'new' | null>(null);
  const shown = data.applications.filter((a) => (filter === 'all' || a.status === filter) && `${a.name} ${a.email} ${a.affiliation}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <Title note="Requests from the Join the TPC form. Only the people you approve appear on the website.">TPC applications</Title>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Filter value={filter} onChange={setFilter} rows={data.applications} />
        <input aria-label="Search applications" placeholder="Search name, email or affiliation" className={`${input} !mt-0 !w-64`} value={search} onChange={(e) => setSearch(e.target.value)} />
        <button type="button" className={plain} disabled={!data.applications.length} onClick={() => exportCsv('tpc-applications.csv', data.applications, ['createdAt', 'status', 'name', 'email', 'title', 'affiliation', 'expertise', 'experience', 'publications', 'motivation', 'website', 'linkedin', 'github', 'scholar'])}>Export CSV</button>
      </div>
      {shown.length
        ? <ul className="space-y-3">{shown.map((a) => <ApplicationRow key={a.id} a={a} groups={data.groups} current={data.members.find((m) => m.id === a.memberId)} run={run} />)}</ul>
        : <Empty>{filter === 'pending' ? 'No requests are waiting. New ones appear here as soon as they are submitted.' : 'Nothing here.'}</Empty>}

      <div className="mt-14"><Title note="Approved members only. Drag the handle to reorder within a committee; use Committee in the expanded row to move between committees.">Committee directory</Title></div>
      <button type="button" className={`${blue} mb-5`} onClick={() => setEditing('new')}>Add member</button>
      <div className="space-y-5">
        {data.groups.map((group) => {
          const members = data.members.filter((m) => m.group === group);
          return (
            <section key={group} aria-label={group} className={`${card} p-5`}>
              <h2 className="mb-4 !text-lg !text-slate-900">{group} <span className="text-sm font-normal text-slate-400">({members.length})</span></h2>
              {members.length
                ? <SortList items={members} url="/admin/reorder" extra={{ group }} run={run} label={(m) => m.name} render={(m) => <MemberRow m={m} groups={data.groups} run={run} onEdit={() => setEditing(m)} />} />
                : <p className="text-sm text-slate-400">No members yet.</p>}
            </section>
          );
        })}
      </div>
      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add member' : 'Edit member'}>
        {editing !== null && <MemberForm key={editing === 'new' ? 'new' : editing.id} member={editing === 'new' ? null : editing} groups={data.groups} run={run} onDone={() => setEditing(null)} />}
      </Modal>
    </>
  );
}
