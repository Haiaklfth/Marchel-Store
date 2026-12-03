import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Boxes,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  Tags,
  Users,
  Landmark,
} from "lucide-react";
import BrandLogo from "../components/brand/BrandLogo";
import { useAuth } from "../contexts/authContext";
import { useRouteTransition } from "../hooks/useRouteTransition";
import { useRef } from "react";

const navigationItems = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Produk", to: "/admin/products", icon: Boxes },
  { label: "Kategori", to: "/admin/categories", icon: Tags },
  { label: "Pesanan", to: "/admin/orders", icon: ClipboardList },
  { label: "Rekening Bank", to: "/admin/bank-accounts", icon: Landmark },
  { label: "Pengguna", to: "/admin/users", icon: Users },
];

function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mainRef = useRef(null);
  useRouteTransition(mainRef);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="theme-midnight min-h-screen bg-slate-50 text-slate-900">
      {isMenuOpen && <button type="button" aria-label="Tutup menu admin" onClick={() => setIsMenuOpen(false)} className="fixed inset-0 z-30 bg-black/60 lg:hidden" />}
      <aside id="admin-sidebar" className={`fixed inset-y-0 left-0 z-40 w-72 flex-col bg-slate-950 text-white transition-transform lg:flex ${isMenuOpen ? "flex translate-x-0" : "hidden -translate-x-full lg:translate-x-0"}`}>
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-7">
          <div>
            <BrandLogo size="sm" />
            <p className="text-xs text-slate-400">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-8">
          <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Menu Utama
          </p>
          {navigationItems.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={label}
              to={to}
              end={end}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#2563EB] text-white shadow-lg shadow-blue-950/30"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 rounded-xl bg-white/5 px-4 py-3">
            <p className="truncate text-sm font-semibold">{user?.name}</p>
            <p className="truncate text-xs text-slate-400">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-red-500/10 hover:text-red-300"
          >
            <LogOut size={19} />
            Keluar
          </button>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={isMenuOpen ? "Tutup menu admin" : "Buka menu admin"}
              aria-expanded={isMenuOpen}
              aria-controls="admin-sidebar"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <div>
              <p className="text-sm text-slate-500">Administrator</p>
              <h1 className="font-bold text-slate-900">Panel Admin</h1>
            </div>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#2563EB]">
            ADMIN
          </span>
        </header>

        <main ref={mainRef} className="min-h-[calc(100vh-5rem)] p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
