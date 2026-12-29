import { useCallback, useEffect, useState } from "react";
import {
  CircleDollarSign,
  LoaderCircle,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import { getDashboardStats } from "../../services/dashboardService";

const statisticCards = [
  {
    key: "totalRevenue",
    label: "Total Pendapatan",
    icon: CircleDollarSign,
    tone: "bg-blue-50 text-[#2563EB]",
    format: (value) => `Rp ${value.toLocaleString("id-ID")}`,
  },
  {
    key: "totalOrders",
    label: "Total Pesanan",
    icon: ShoppingCart,
    tone: "bg-violet-50 text-violet-600",
    format: (value) => value.toLocaleString("id-ID"),
  },
  {
    key: "activeProducts",
    label: "Produk Aktif",
    icon: Package,
    tone: "bg-emerald-50 text-emerald-600",
    format: (value) => value.toLocaleString("id-ID"),
  },
  {
    key: "totalUsers",
    label: "Total Pengguna",
    icon: Users,
    tone: "bg-amber-50 text-amber-600",
    format: (value) => value.toLocaleString("id-ID"),
  },
];

const statusLabels = {
  PENDING: "Menunggu Pembayaran",
  PAID: "Dibayar",
  PROCESSING: "Diproses",
  SHIPPED: "Dikirim",
  COMPLETED: "Selesai",
  CANCELLED: "Dibatalkan",
};

const statusStyles = {
  PENDING: "bg-amber-50 text-amber-700",
  PAID: "bg-blue-50 text-blue-700",
  PROCESSING: "bg-blue-50 text-blue-700",
  SHIPPED: "bg-violet-50 text-violet-700",
  COMPLETED: "bg-emerald-50 text-emerald-700",
  CANCELLED: "bg-red-50 text-red-700",
};

function formatDate(value) {
  return new Date(value).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function AdminPlaceholder() {
  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      setDashboard(await getDashboardStats());
    } catch (requestError) {
      console.error("Gagal memuat dashboard admin:", requestError);
      setError(
        requestError.response?.data?.message ||
          "Gagal memuat data dashboard. Silakan coba lagi.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadDashboard();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadDashboard]);

  const statistics = dashboard?.statistics;
  const recentOrders = dashboard?.recentOrders || [];

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#2563EB]">Overview</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Selamat datang kembali, Admin
          </h2>
          <p className="mt-2 text-slate-500">
            Pantau perkembangan toko dari satu tempat.
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <span>{error}</span>
          <button
            type="button"
            onClick={loadDashboard}
            className="w-fit rounded-lg bg-red-600 px-3 py-2 font-semibold text-white hover:bg-red-700"
          >
            Coba lagi
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-16 text-slate-500 shadow-sm">
          <LoaderCircle className="animate-spin" size={20} />
          Memuat data dashboard...
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statisticCards.map(({ key, label, icon: Icon, tone, format }) => (
              <div
                key={key}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className={`w-fit rounded-xl p-3 ${tone}`}>
                  <Icon size={21} />
                </div>
                <p className="mt-5 text-sm text-slate-500">{label}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {format(Number(statistics?.[key] || 0))}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5 sm:px-6">
              <h3 className="font-bold text-slate-900">Pesanan Terbaru</h3>
              <p className="mt-1 text-sm text-slate-500">
                Pesanan terbaru yang tercatat di database.
              </p>
            </div>

            {recentOrders.length === 0 ? (
              <div className="px-6 py-16 text-center text-slate-500">
                Belum ada pesanan di database.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">ID Pesanan</th>
                      <th className="px-6 py-4 font-semibold">Pelanggan</th>
                      <th className="px-6 py-4 font-semibold">Tanggal</th>
                      <th className="px-6 py-4 font-semibold">Total</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="text-slate-700">
                        <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900">
                          {order.id}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          {order.customer?.name || order.customer?.email || "-"}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 font-medium">
                          Rp {Number(order.total).toLocaleString("id-ID")}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                              statusStyles[order.status] ||
                              "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {statusLabels[order.status] || order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default AdminPlaceholder;
