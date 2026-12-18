export type DepartmentKey =
  | 'BPH'
  | 'DPH'
  | 'Sekben'
  | 'Ilpres'
  | 'PSDM'
  | 'Hublu'
  | 'Medinfo'
  | 'Ekraf'
  | 'Seniora';

export interface Pengurus {
  id: string;
  dept: DepartmentKey;
  name: string;
  role: string;
  birthday: string; // DD-MM-YYYY
  photoUrl: string;
  driveLink?: string;
}

export interface DepartmentInfo {
  key: DepartmentKey;
  index: string;
  title: string;
  shortName: string;
  logo: string;
  description: string;
  prokers: string[];
}

export interface ProkerItem {
  id: string;
  name: string;
  dept: DepartmentKey;
  timeline: string;
  status: 'Selesai' | 'Berjalan' | 'Mendatang';
  description: string;
  featured?: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Kegiatan' | 'Keilmuan' | 'Prestasi' | 'Pengumuman';
  department: string;
  author: string;
  date: string;
  excerpt: string;
  coverUrl: string;
  quote?: string;
  quoteAuthor?: string;
  paragraphs: string[];
  contentHtml?: string;
  status: 'Draft' | 'Terjadwal' | 'Terbit Publik';
  highlighted: boolean;
}

export type TicketType = 'DES' | 'MP' | 'JRS' | 'KST' | 'STB';
export type TicketStatus = 'Antre Verifikasi' | 'Diproses' | 'Review & Revisi' | 'Selesai' | 'Ditolak';

export interface ServiceTicket {
  id: string;
  code: string; // e.g. #DES-014, #MP-104, #JRS-001, #KST-001, #STB-004
  type: TicketType;
  title: string;
  requester: string;
  organization: string;
  whatsapp?: string;
  instagram?: string;
  targetDate?: string;
  targetTime?: string;
  format?: string;
  status: TicketStatus;
  pjName?: string;
  adminNote: string;
  driveLink?: string;
  sopLink?: string;
  posterDataUrl?: string; // Uploaded poster HD for Medpart Auto-Design
  caption?: string;
  details: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface BrandingSettings {
  cabinetName: string;
  shortCabinet: string;
  period: string;
  primaryColor: string;
  accentColor: string;
  tagline: string;
  youtubeUrl: string;
  oprecOpen: boolean;
  oprecDeadline: string;
  agendaLabel: string;
  agendaTitle: string;
  agendaOrganizer: string;
  agendaDatePlace: string;
  agendaLink: string;
  kahimaName?: string;
  kahimaRole?: string;
  kahimaQuote?: string;
  kahimaPhotoUrl?: string;
  wakahimaName?: string;
  wakahimaRole?: string;
  wakahimaQuote?: string;
  wakahimaPhotoUrl?: string;
}

export interface BankMateriItem {
  year: string;
  label: string;
  description: string;
  url: string;
}

export interface OprecApplicant {
  id: string;
  name: string;
  nim: string;
  angkatan: string;
  whatsapp: string;
  pilihan1: DepartmentKey;
  pilihan2: DepartmentKey;
  cvLink: string;
  motivation: string;
  status: 'Menunggu' | 'Lolos Berkas' | 'Diterima';
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  label: string; // e.g. "OKTOBER 2026 · PSDM & ILPRES"
  title: string;
  description?: string;
  imageUrl?: string;
  theme: 'dark' | 'light' | 'slate';
  link?: string;
  featured?: boolean;
  order: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Admin Medinfo' | 'Admin Hublu' | 'Admin PSDM' | 'Admin DPH';
  dept: DepartmentKey;
}
