export type Cluster = 'Green AI & Computing' | 'Clean Energy & Smart Grids' | 'Sustainable IoT & Systems';
export interface Track { id: string; title: string; short: string; cluster: Cluster; summary: string; focus: string[] }
export interface Keynote { name: string; role: string; url: string; photo?: string }
export interface Member { name: string; org: string }
export interface CommitteeGroup { group: string; members: Member[] }
export type SessionType = 'Networking' | 'Session' | 'Keynote' | 'Break' | 'Lunch';
export interface Session { slot: string; type: SessionType; title: string; detail: string }
export interface AgendaDay { id: string; label: string; sessions: Session[] }
export interface Faq { q: string; a: string }
export interface Destination { name: string; knownFor: string }
export interface LinkItem { label: string; url: string }
