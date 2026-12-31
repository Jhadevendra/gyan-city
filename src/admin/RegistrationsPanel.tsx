import { useState } from 'react';
import { api, jsonBody, type AdminData, type Registration } from '../data/api';
import { conference } from '../data/icgcetData';
import { Badge, Empty, Filter, Title, card, danger, exportCsv, green, input, plain, type Run, type Status } from './shared';

const mail = (r: Registration) => {
  const body = r.status === 'approved'
    ? `Dear ${r.name},\n\nYour registration request for ${conference.short} has been approved. Payment details are on the conference website.\n\nRegards,\nOrganising team`
    : `Dear ${r.name},\n\nThank you for your interest in ${conference.short}. We are unable to approve your registration request.\n\nRegards,\nOrganising team`;
  return `mailto:${r.email}?subject=${encodeURIComponent(`${conference.short} registration`)}&body=${encodeURIComponent(body)}`;
};

export default function RegistrationsPanel({ data, run }: { data: AdminData; run: Run }) {
  const [filter, setFilter] = useState('pending');
  const [search, setSearch] = useState('');
  const set = (id: string, status: Status) => run(() => api(`/admin/registrations/${id}/status`, jsonBody({ status })));
  const shown = data.registrations.filter((r) => (filter === 'all' || r.status === filter) && `${r.name} ${r.email} ${r.affiliation} ${r.paperId}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <Title note="Requests from the Register form. Approving does not send an email or take payment; use Email to tell the person.">Registrations</Title>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Filter value={filter} onChange={setFilter} rows={data.registrations} />
        <input aria-label="Search registrations" placeholder="Search name, email or paper ID" className={`${input} !mt-0 !w-64`} value={search} onChange={(e) => setSearch(e.target.value)} />
        <button type="button" className={plain} disabled={!data.registrations.length} onClick={() => exportCsv('registrations.csv', data.registrations, ['createdAt', 'status', 'name', 'email', 'affiliation', 'country', 'category', 'paperId', 'message'])}>Export CSV</button>
      </div>
      {shown.length ? (
        <ul className="space-y-3">
          {shown.map((r) => (
            <li key={r.id} className={`${card} flex flex-wrap items-center gap-3 p-4`}>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-900">{r.name} <span className="ml-1 text-sm font-normal text-alpineTeal">{r.category}{r.paperId && ` · Paper ${r.paperId}`}</span></p>
                <p className="break-words text-sm text-slate-500">{r.affiliation} · {r.country} · {r.email}</p>
                {r.message && <p className="mt-1 whitespace-pre-wrap text-sm">{r.message}</p>}
                <p className="text-xs text-slate-400">Received {new Date(r.createdAt).toLocaleString()}</p>
              </div>
              <Badge status={r.status} />
              {r.status !== 'approved' && <button type="button" className={green} onClick={() => set(r.id, 'approved')}>Approve</button>}
              {r.status !== 'rejected' && <button type="button" className={danger} onClick={() => set(r.id, 'rejected')}>Decline</button>}
              {r.status !== 'pending' && <a className={plain} href={mail(r)}>Email</a>}
              <button type="button" className={plain} onClick={() => window.confirm(`Permanently delete the request from ${r.name}?`) && run(() => api(`/admin/registrations/${r.id}`, { method: 'DELETE' }))}>Delete</button>
            </li>
          ))}
        </ul>
      ) : <Empty>{filter === 'pending' ? 'No registration requests are waiting.' : 'Nothing here.'}</Empty>}
    </>
  );
}
