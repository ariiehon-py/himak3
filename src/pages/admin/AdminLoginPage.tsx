import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, LockKey } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';

export function AdminLoginPage() {
  const { loginAdmin, branding } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAdmin(email);
    navigate('/admin/dashboard');
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-[#0E0E10] p-12 text-white lg:flex">
        <Link to="/" className="inline-flex items-center gap-2 text-[13px] text-[#A1A1AA] hover:text-white">
          <ArrowLeft size={15} />
          <span>Kembali ke Web Publik</span>
        </Link>

        <div>
          <div className="flex items-center gap-3">
            <img src="/logos/Hima.png" alt="HIMA K3" className="h-11 w-11 object-contain" />
            <img src="/logos/Kabinet.png" alt="Adyanala" className="h-11 w-11 object-contain" />
          </div>
          <h1 className="wordmark-tight mt-6 text-[52px] leading-none font-semibold">
            HIMA K3 Admin
          </h1>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#A1A1AA]">
            Pusat kendali layanan internal & eksternal, Auto-Design Feeds Media Partner, Editor Berita, dan manajemen data {branding.cabinetName}.
          </p>
        </div>

        <p className="text-[12px] text-[#71717A]">
          2026 HIMA D-IV K3 UNAIR · Departemen Media & Informasi
        </p>
      </div>

      <div className="flex items-center justify-center bg-white p-8">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F5F5] text-brand-primary">
            <LockKey size={20} />
          </div>
          <div>
            <h2 className="text-[28px] font-semibold text-[#0D0D0F]">Masuk Portal Admin</h2>
            <p className="mt-1 text-[13px] text-[#52525B]">
              Gunakan akun pengurus HIMA K3 UNAIR untuk mengakses dashboard.
            </p>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="adminloginpage-field-1">Email Pengurus</label>
            <input id="adminloginpage-field-1"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="adminloginpage-field-2">Kata Sandi</label>
            <input id="adminloginpage-field-2"
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0D0D0F] text-[13px] font-semibold text-white hover:opacity-90"
          >
            <span>Masuk Dashboard</span>
            <ArrowUpRight size={14} />
          </button>
        </form>
      </div>
    </div>
  );
}
