import { useEffect, useState } from 'react';
import { committee } from './icgcetData';
import contentSeed from './content.json';

export interface Profile { expertise: string[]; website: string; linkedin: string; github: string; scholar: string }
export interface CommitteeMember extends Profile { id: string; group: string; order: number; name: string; title: string; org: string; brief: string; photo: string; visible?: boolean }
export interface Application extends Profile {
  id: string; createdAt: string; status: 'pending' | 'approved' | 'rejected'; memberId: string; name: string; email: string;
  affiliation: string; title: string; experience: string; publications: string; motivation: string; photo: string;
}
export interface Committee { groups: string[]; members: CommitteeMember[] }
export interface Speaker { id: string; order: number; name: string; org: string; brief: string; url: string; photo: string; visible?: boolean }
export interface AgendaSession { id: string; order: number; day: string; slot: string; type: string; title: string; detail: string; visible?: boolean }
export interface Sponsor { id: string; order: number; name: string; url: string; photo: string; visible?: boolean }
export interface Content { speakers: Speaker[]; sessions: AgendaSession[]; sponsors: Sponsor[] }
export interface Registration {
  id: string; createdAt: string; status: 'pending' | 'approved' | 'rejected'; name: string; email: string;
  affiliation: string; country: string; category: string; paperId: string; message: string;
}
export interface AdminData extends Committee, Content { adminName: string; applications: Application[]; registrations: Registration[] }

// Uploaded files are served by the API; a value starting with / is a file in public/.
export const photoUrl = (name: string) => (name.startsWith('/') ? name : `/api/photos/${name}`);

export async function api<T = { ok: true }>(url: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${url}`, { ...options, headers: { 'X-Requested-With': 'icgcet', ...options.headers } });
  // A static host answers /api with the website's HTML, so check the type as well as the status.
  if (!res.headers.get('content-type')?.includes('json')) throw Object.assign(new Error('The application server is not running.'), { status: 0 });
  const body = await res.json();
  if (!res.ok) throw Object.assign(new Error(body.error ?? 'Request failed.'), { status: res.status });
  return body as T;
}

export const jsonBody = (data: unknown): RequestInit => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });

/** Shown when there is no server (static hosting or the single-file preview). */
export const staticCommittee: Committee = {
  groups: committee.map((g) => g.group),
  members: committee.flatMap((g) => g.members.map((m, order) => ({
    id: `${g.group}-${order}`, group: g.group, order, name: m.name, title: '', org: m.org, brief: '',
    expertise: [], website: '', linkedin: '', github: '', scholar: '', photo: '',
  }))),
};

const number = <T,>(items: T[]) => items.map((item, order) => ({ id: String(order), order, ...item }));
export const staticContent: Content = { speakers: number(contentSeed.speakers), sessions: number(contentSeed.sessions), sponsors: number(contentSeed.sponsors) };

/** Speakers, agenda and sponsors as the admin has them; the built-in list when there is no server. */
export function useContent() {
  const [content, setContent] = useState<Content>(staticContent);
  useEffect(() => { api<Content>('/content').then(setContent).catch(() => {}); }, []);
  return content;
}
