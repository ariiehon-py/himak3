import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { ScrollProgressBar, SmoothScroll } from './components/SmoothScroll';
import { SeoManager } from './components/SeoManager';
import { PageTransition } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';

const AdminLayout = lazy(() =>
  import('./components/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);
const BeritaPage = lazy(() =>
  import('./pages/BeritaPage').then((m) => ({ default: m.BeritaPage }))
);
const NewsDetailPage = lazy(() =>
  import('./pages/NewsDetailPage').then((m) => ({ default: m.NewsDetailPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const ProkerPage = lazy(() =>
  import('./pages/ProkerPage').then((m) => ({ default: m.ProkerPage }))
);
const PengurusPage = lazy(() =>
  import('./pages/PengurusPage').then((m) => ({ default: m.PengurusPage }))
);
const PengaduanPage = lazy(() =>
  import('./pages/PengaduanPage').then((m) => ({ default: m.PengaduanPage }))
);
const ReqDesainPage = lazy(() =>
  import('./pages/ReqDesainPage').then((m) => ({ default: m.ReqDesainPage }))
);
const BankMateriPage = lazy(() =>
  import('./pages/BankMateriPage').then((m) => ({ default: m.BankMateriPage }))
);
const OprecPage = lazy(() =>
  import('./pages/OprecPage').then((m) => ({ default: m.OprecPage }))
);
const MedpartPage = lazy(() =>
  import('./pages/MedpartPage').then((m) => ({ default: m.MedpartPage }))
);
const StubanPage = lazy(() =>
  import('./pages/StubanPage').then((m) => ({ default: m.StubanPage }))
);
const CekStatusPage = lazy(() =>
  import('./pages/CekStatusPage').then((m) => ({ default: m.CekStatusPage }))
);
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const AdminLayananPage = lazy(() =>
  import('./pages/admin/AdminLayananPage').then((m) => ({ default: m.AdminLayananPage }))
);
const AdminKontenPage = lazy(() =>
  import('./pages/admin/AdminKontenPage').then((m) => ({ default: m.AdminKontenPage }))
);
const AdminBrandingPage = lazy(() =>
  import('./pages/admin/AdminBrandingPage').then((m) => ({ default: m.AdminBrandingPage }))
);
const AdminOprecPage = lazy(() =>
  import('./pages/admin/AdminOprecPage').then((m) => ({ default: m.AdminOprecPage }))
);
const AdminBeritaEditorPage = lazy(() =>
  import('./pages/admin/AdminBeritaEditorPage').then((m) => ({
    default: m.AdminBeritaEditorPage,
  }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-[13px] font-medium text-[#52525B]">
      Memuat halaman...
    </div>
  );
}

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Preloader />
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <PageTransition>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <SeoManager />
          <SmoothScroll />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/berita" element={<BeritaPage />} />
                <Route path="/berita/:slug" element={<NewsDetailPage />} />
                <Route path="/proker" element={<ProkerPage />} />
                <Route path="/pengurus" element={<PengurusPage />} />
                <Route path="/internal/pengaduan" element={<PengaduanPage />} />
                <Route path="/internal/req-desain" element={<ReqDesainPage />} />
                <Route path="/internal/bank-materi" element={<BankMateriPage />} />
                <Route path="/internal/oprec" element={<OprecPage />} />
                <Route path="/eksternal/medpart" element={<MedpartPage />} />
                <Route path="/eksternal/stuban" element={<StubanPage />} />
                <Route path="/cek-status" element={<CekStatusPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="layanan" element={<AdminLayananPage />} />
                <Route path="konten" element={<AdminKontenPage />} />
                <Route path="konten/berita/baru" element={<AdminBeritaEditorPage />} />
                <Route path="konten/berita/edit/:id" element={<AdminBeritaEditorPage />} />
                <Route path="branding" element={<AdminBrandingPage />} />
                <Route path="oprec" element={<AdminOprecPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
