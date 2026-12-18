import React, { createContext, useContext, useEffect, useState } from 'react';
import pengurusRaw from '../data/pengurus.json';
import {
  DEFAULT_BRANDING,
  INITIAL_ADMIN_USERS,
  INITIAL_GALLERY,
  INITIAL_NEWS,
  INITIAL_OPREC_APPLICANTS,
  INITIAL_PROKERS,
  INITIAL_TICKETS,
} from '../data/seedData';
import { getFirebase, isFirebaseConfigured, stripUndefined } from '../lib/firebase';
import type {
  AdminUser,
  BrandingSettings,
  GalleryItem,
  NewsArticle,
  OprecApplicant,
  Pengurus,
  ProkerItem,
  ServiceTicket,
  TicketStatus,
  TicketType,
} from '../types';

interface AppContextValue {
  branding: BrandingSettings;
  updateBranding: (patch: Partial<BrandingSettings>) => void;
  pengurus: Pengurus[];
  addPengurus: (item: Omit<Pengurus, 'id'>) => void;
  updatePengurus: (id: string, patch: Partial<Pengurus>) => void;
  deletePengurus: (id: string) => void;
  prokers: ProkerItem[];
  addProker: (item: Omit<ProkerItem, 'id'>) => void;
  updateProker: (id: string, patch: Partial<ProkerItem>) => void;
  deleteProker: (id: string) => void;
  news: NewsArticle[];
  saveNewsArticle: (article: NewsArticle) => Promise<void>;
  deleteNewsArticle: (id: string) => void;
  gallery: GalleryItem[];
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'order'>) => void;
  updateGalleryItem: (id: string, patch: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;
  setFeaturedGalleryItem: (id: string) => void;
  tickets: ServiceTicket[];
  createTicket: (
    type: TicketType,
    data: Omit<ServiceTicket, 'id' | 'code' | 'type' | 'status' | 'adminNote' | 'createdAt' | 'updatedAt'>
  ) => ServiceTicket;
  updateTicket: (id: string, patch: Partial<ServiceTicket>) => void;
  oprecApplicants: OprecApplicant[];
  submitOprec: (data: Omit<OprecApplicant, 'id' | 'status' | 'createdAt'>) => void;
  updateOprecStatus: (id: string, status: OprecApplicant['status']) => void;
  adminUsers: AdminUser[];
  currentAdmin: AdminUser | null;
  authLoading: boolean;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  firebaseActive: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveLocal(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`[HIMA K3] localStorage quota exceeded for ${key}:`, err);
  }
}

function nowFormatted(): string {
  const d = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()} · ${hh}:${mm} WIB`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [branding, setBranding] = useState<BrandingSettings>(() => ({
    ...DEFAULT_BRANDING,
    ...loadLocal('hk3_branding_v2', DEFAULT_BRANDING),
  }));
  const [pengurus, setPengurus] = useState<Pengurus[]>(() =>
    loadLocal('hk3_pengurus_v2', pengurusRaw as Pengurus[])
  );
  const [prokers, setProkers] = useState<ProkerItem[]>(() =>
    loadLocal('hk3_prokers_v2', INITIAL_PROKERS)
  );
  const [news, setNews] = useState<NewsArticle[]>(() =>
    loadLocal('hk3_news_v2', INITIAL_NEWS)
  );
  const [gallery, setGallery] = useState<GalleryItem[]>(() =>
    loadLocal('hk3_gallery_v1', INITIAL_GALLERY)
  );
  const [tickets, setTickets] = useState<ServiceTicket[]>(() =>
    loadLocal('hk3_tickets_v2', INITIAL_TICKETS)
  );
  const [oprecApplicants, setOprecApplicants] = useState<OprecApplicant[]>(() =>
    loadLocal('hk3_oprec_v2', INITIAL_OPREC_APPLICANTS)
  );
  const [adminUsers] = useState<AdminUser[]>(INITIAL_ADMIN_USERS);
  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isFirebaseConfigured);

  // Inject dynamic CSS variables whenever branding changes
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', branding.primaryColor);
    root.style.setProperty('--brand-accent', branding.accentColor);
    saveLocal('hk3_branding_v2', branding);
  }, [branding]);

  useEffect(() => {
    saveLocal('hk3_pengurus_v2', pengurus);
  }, [pengurus]);

  useEffect(() => {
    saveLocal('hk3_prokers_v2', prokers);
  }, [prokers]);

  useEffect(() => {
    saveLocal('hk3_news_v2', news);
  }, [news]);

  useEffect(() => {
    saveLocal('hk3_gallery_v1', gallery);
  }, [gallery]);

  useEffect(() => {
    saveLocal('hk3_tickets_v2', tickets);
  }, [tickets]);

  useEffect(() => {
    saveLocal('hk3_oprec_v2', oprecApplicants);
  }, [oprecApplicants]);

  // Live Firestore sync when .env Firebase keys are present (lazy-loaded)
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    let active = true;
    const unsubs: (() => void)[] = [];

    getFirebase().then((fb) => {
      if (!fb || !active) return;
      const { db, firestore, auth, authMod } = fb;

      // Keep admin session strictly synced with Firebase Authentication
      unsubs.push(
        authMod.onAuthStateChanged(auth, (fbUser) => {
          if (!active) return;
          if (fbUser && fbUser.email) {
            const matched = INITIAL_ADMIN_USERS.find(
              (u) => u.email.toLowerCase() === fbUser.email!.toLowerCase()
            );
            setCurrentAdmin(
              matched ?? {
                id: fbUser.uid,
                name: fbUser.displayName || fbUser.email.split('@')[0] || 'Admin HIMA K3',
                email: fbUser.email,
                role: 'Super Admin',
                dept: 'Medinfo',
              }
            );
          } else {
            setCurrentAdmin(null);
            try {
              localStorage.removeItem('hk3_admin_session');
            } catch {
              // ignore
            }
          }
          setAuthLoading(false);
        })
      );

      unsubs.push(
        firestore.onSnapshot(
          firestore.collection(db, 'tickets'),
          (snap) => {
            const list = snap.docs
              .map((d) => d.data() as ServiceTicket)
              .sort((a, b) => (b.id > a.id ? 1 : -1));
            setTickets(list);
          },
          () => {}
        )
      );

      unsubs.push(
        firestore.onSnapshot(
          firestore.collection(db, 'news'),
          (snap) => {
            const list = snap.docs
              .map((d) => d.data() as NewsArticle)
              .sort((a, b) => (b.id > a.id ? 1 : -1));
            setNews(list);
          },
          () => {}
        )
      );

      unsubs.push(
        firestore.onSnapshot(
          firestore.collection(db, 'gallery'),
          (snap) => {
            if (snap.empty) return;
            const list = snap.docs
              .map((d) => d.data() as GalleryItem)
              .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
            setGallery(list);
          },
          () => {}
        )
      );

      unsubs.push(
        firestore.onSnapshot(
          firestore.collection(db, 'oprec'),
          (snap) => {
            const list = snap.docs
              .map((d) => d.data() as OprecApplicant)
              .sort((a, b) => (b.id > a.id ? 1 : -1));
            setOprecApplicants(list);
          },
          () => {}
        )
      );

      unsubs.push(
        firestore.onSnapshot(
          firestore.doc(db, 'settings', 'branding'),
          (snap) => {
            if (snap.exists()) {
              setBranding((prev) => ({ ...prev, ...(snap.data() as Partial<BrandingSettings>) }));
            }
          },
          () => {}
        )
      );
    });

    return () => {
      active = false;
      unsubs.forEach((fn) => fn());
    };
  }, []);

  const syncDocStrict = async (col: string, id: string, data: object, merge = false): Promise<void> => {
    if (!isFirebaseConfigured) return;
    const payload = stripUndefined(data as Record<string, unknown>);
    const fb = await getFirebase();
    if (!fb) return;
    const { db, firestore } = fb;
    if (merge) {
      await firestore.setDoc(firestore.doc(db, col, id), payload, { merge: true });
    } else {
      await firestore.setDoc(firestore.doc(db, col, id), payload);
    }
  };

  const syncDoc = (col: string, id: string, data: object, merge = false) => {
    syncDocStrict(col, id, data, merge).catch((err) => {
      console.error(`[HIMA K3] Firestore sync failed for ${col}/${id}:`, err);
    });
  };

  const removeDoc = (col: string, id: string) => {
    if (!isFirebaseConfigured) return;
    getFirebase()
      .then((fb) => {
        if (!fb) return;
        return fb.firestore.deleteDoc(fb.firestore.doc(fb.db, col, id));
      })
      .catch(() => {});
  };

  const updateBranding = (patch: Partial<BrandingSettings>) => {
    setBranding((prev) => {
      const next = { ...prev, ...patch };
      syncDoc('settings', 'branding', next, true);
      return next;
    });
  };

  const addPengurus = (item: Omit<Pengurus, 'id'>) => {
    const next: Pengurus = { ...item, id: `p-${Date.now()}` };
    setPengurus((prev) => [next, ...prev]);
    syncDoc('pengurus', next.id, next);
  };

  const updatePengurus = (id: string, patch: Partial<Pengurus>) => {
    setPengurus((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const updated = { ...p, ...patch };
        syncDoc('pengurus', id, updated, true);
        return updated;
      })
    );
  };

  const deletePengurus = (id: string) => {
    setPengurus((prev) => prev.filter((p) => p.id !== id));
    removeDoc('pengurus', id);
  };

  const addProker = (item: Omit<ProkerItem, 'id'>) => {
    const next: ProkerItem = { ...item, id: `pr-${Date.now()}` };
    setProkers((prev) => [next, ...prev]);
    syncDoc('prokers', next.id, next);
  };

  const updateProker = (id: string, patch: Partial<ProkerItem>) => {
    setProkers((prev) =>
      prev.map((pr) => {
        if (pr.id !== id) return pr;
        const updated = { ...pr, ...patch };
        syncDoc('prokers', id, updated, true);
        return updated;
      })
    );
  };

  const deleteProker = (id: string) => {
    setProkers((prev) => prev.filter((pr) => pr.id !== id));
    removeDoc('prokers', id);
  };

  const saveNewsArticle = async (article: NewsArticle): Promise<void> => {
    await syncDocStrict('news', article.id, article);
    setNews((prev) => {
      const exists = prev.some((n) => n.id === article.id);
      return exists
        ? prev.map((n) => (n.id === article.id ? article : n))
        : [article, ...prev];
    });
  };

  const deleteNewsArticle = (id: string) => {
    setNews((prev) => prev.filter((n) => n.id !== id));
    removeDoc('news', id);
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id' | 'order'>) => {
    setGallery((prev) => {
      const next: GalleryItem = {
        ...item,
        id: `gal-${Date.now()}`,
        order: prev.length,
      };
      const updated = item.featured
        ? [next, ...prev.map((g, i) => ({ ...g, featured: false, order: i + 1 }))]
        : [...prev, next];
      if (item.featured) {
        updated.forEach((g) => syncDoc('gallery', g.id, g));
      } else {
        syncDoc('gallery', next.id, next);
      }
      return updated;
    });
  };

  const updateGalleryItem = (id: string, patch: Partial<GalleryItem>) => {
    setGallery((prev) =>
      prev.map((g) => {
        if (g.id !== id) return patch.featured ? { ...g, featured: false } : g;
        const updated = { ...g, ...patch };
        syncDoc('gallery', id, updated, true);
        return updated;
      })
    );
  };

  const deleteGalleryItem = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    removeDoc('gallery', id);
  };

  const setFeaturedGalleryItem = (id: string) => {
    setGallery((prev) => {
      const target = prev.find((g) => g.id === id);
      if (!target) return prev;
      const rest = prev.filter((g) => g.id !== id);
      const next = [
        { ...target, featured: true, order: 0 },
        ...rest.map((g, idx) => ({ ...g, featured: false, order: idx + 1 })),
      ];
      next.forEach((g) => syncDoc('gallery', g.id, g));
      return next;
    });
  };

  const createTicket: AppContextValue['createTicket'] = (type, data) => {
    const num = Math.floor(100 + Math.random() * 899);
    const code = `#${type}-${num}`;
    const timestamp = nowFormatted();
    const ticket: ServiceTicket = {
      ...data,
      id: `tk-${Date.now()}`,
      code,
      type,
      status: 'Antre Verifikasi',
      adminNote: 'Pengajuan Anda telah diterima dan sedang menunggu peninjauan pengurus.',
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    setTickets((prev) => [ticket, ...prev]);
    syncDoc('tickets', ticket.id, ticket);
    fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'ticket',
        type: ticket.type,
        code: ticket.code,
        title: ticket.title,
        requester: ticket.requester,
        organization: ticket.organization,
        whatsapp: ticket.whatsapp,
        instagram: ticket.instagram,
        targetDate: ticket.targetDate,
        targetTime: ticket.targetTime,
        format: ticket.format,
        driveLink: ticket.driveLink,
        details: ticket.details,
      }),
    }).catch(() => {});
    return ticket;
  };

  const updateTicket = (id: string, patch: Partial<ServiceTicket>) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const updated: ServiceTicket = {
          ...t,
          ...patch,
          status: (patch.status ?? t.status) as TicketStatus,
          updatedAt: nowFormatted(),
        };
        syncDoc('tickets', id, updated, true);
        return updated;
      })
    );
  };

  const submitOprec: AppContextValue['submitOprec'] = (data) => {
    const entry: OprecApplicant = {
      ...data,
      id: `op-${Date.now()}`,
      status: 'Menunggu',
      createdAt: nowFormatted(),
    };
    setOprecApplicants((prev) => [entry, ...prev]);
    syncDoc('oprec', entry.id, entry);
    fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'oprec',
        name: entry.name,
        nim: entry.nim,
        angkatan: entry.angkatan,
        whatsapp: entry.whatsapp,
        pilihan1: entry.pilihan1,
        pilihan2: entry.pilihan2,
        cvLink: entry.cvLink,
      }),
    }).catch(() => {});
  };

  const updateOprecStatus = (id: string, status: OprecApplicant['status']) => {
    setOprecApplicants((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const updated = { ...a, status };
        syncDoc('oprec', id, { status }, true);
        return updated;
      })
    );
  };

  const loginAdmin = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      return { ok: false, error: 'Email dan kata sandi wajib diisi.' };
    }

    if (!isFirebaseConfigured) {
      return {
        ok: false,
        error: 'Layanan autentikasi belum terkonfigurasi. Hubungi tim Medinfo.',
      };
    }

    try {
      const fb = await getFirebase();
      if (!fb) {
        return { ok: false, error: 'Gagal menghubungkan ke server autentikasi.' };
      }

      const cred = await fb.authMod.signInWithEmailAndPassword(fb.auth, cleanEmail, password);
      const fbUser = cred.user;
      const matched = adminUsers.find(
        (u) => u.email.toLowerCase() === (fbUser.email ?? cleanEmail).toLowerCase()
      );
      setCurrentAdmin(
        matched ?? {
          id: fbUser.uid,
          name: fbUser.displayName || (fbUser.email ?? cleanEmail).split('@')[0] || 'Admin HIMA K3',
          email: fbUser.email ?? cleanEmail,
          role: 'Super Admin',
          dept: 'Medinfo',
        }
      );
      return { ok: true };
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : '';
      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/user-not-found' ||
        code === 'auth/wrong-password'
      ) {
        return {
          ok: false,
          error: 'Email belum terdaftar sebagai admin atau kata sandi salah.',
        };
      }
      if (code === 'auth/invalid-email') {
        return { ok: false, error: 'Format alamat email tidak valid.' };
      }
      if (code === 'auth/too-many-requests') {
        return {
          ok: false,
          error: 'Terlalu banyak percobaan gagal. Coba lagi beberapa menit lagi.',
        };
      }
      if (code === 'auth/user-disabled') {
        return { ok: false, error: 'Akun admin ini sedang dinonaktifkan.' };
      }
      if (code === 'auth/operation-not-allowed') {
        return {
          ok: false,
          error: 'Login Email/Password belum diaktifkan di Firebase Authentication.',
        };
      }
      return { ok: false, error: 'Gagal masuk. Periksa koneksi internet dan coba lagi.' };
    }
  };

  const logoutAdmin = async (): Promise<void> => {
    try {
      const fb = await getFirebase();
      if (fb) {
        await fb.authMod.signOut(fb.auth);
      }
    } catch {
      // ignore signOut errors
    }
    setCurrentAdmin(null);
    try {
      localStorage.removeItem('hk3_admin_session');
    } catch {
      // ignore
    }
  };

  return (
    <AppContext.Provider
      value={{
        branding,
        updateBranding,
        pengurus,
        addPengurus,
        updatePengurus,
        deletePengurus,
        prokers,
        addProker,
        updateProker,
        deleteProker,
        news,
        saveNewsArticle,
        deleteNewsArticle,
        gallery,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        setFeaturedGalleryItem,
        tickets,
        createTicket,
        updateTicket,
        oprecApplicants,
        submitOprec,
        updateOprecStatus,
        adminUsers,
        currentAdmin,
        authLoading,
        loginAdmin,
        logoutAdmin,
        firebaseActive: isFirebaseConfigured,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// oxlint-disable-next-line react/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
