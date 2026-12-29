import { useCallback, useEffect, useState } from "react";
import { ClipboardList, LoaderCircle, RefreshCw, Save } from "lucide-react";
import {
  getAdminOrders,
  updateAdminOrderStatus,
} from "../../services/adminOrderService";
import { useToast } from "../../contexts/useToast";

const statusLabels = {
  PENDING: "Menunggu Pembayaran",
  PAID: "Sudah Dibayar",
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

const statusTransitions = {
  PENDING: ["PENDING", "PAID", "CANCELLED"],
  PAID: ["PAID", "PROCESSING", "CANCELLED"],
  PROCESSING: ["PROCESSING", "SHIPPED", "CANCELLED"],
  SHIPPED: ["SHIPPED", "COMPLETED"],
  COMPLETED: ["COMPLETED"],
  CANCELLED: ["CANCELLED"],
};

function formatDate(value) {
  return new Date(value).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatCurrency(value) {
  return `Rp ${Number(value).toLocaleString("id-ID")}`;
}

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [pendingStatuses, setPendingStatuses] = useState({});
  const [savingOrderId, setSavingOrderId] = useState("");
  const { showToast } = useToast();

  const loadOrders = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      const loadedOrders = await getAdminOrders();
      setOrders(loadedOrders);
      setPendingStatuses(
        Object.fromEntries(loadedOrders.map((order) => [order.id, order.status])),
      );
    } catch (requestError) {
      console.error("Gagal memuat pesanan admin:", requestError);
      setError(
        requestError.response?.data?.message ||
          "Gagal memuat data pesanan. Silakan coba lagi.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleStatusSave = async (order) => {
    const nextStatus = pendingStatuses[order.id] || order.status;
    if (nextStatus === order.status) return;

    try {
      setSavingOrderId(order.id);
      const updatedOrder = await updateAdminOrderStatus(order.id, nextStatus);
      setOrders((currentOrders) =>
        currentOrders.map((currentOrder) =>
          currentOrder.id === updatedOrder.id ? updatedOrder : currentOrder,
        ),
      );
      showToast("Status pesanan berhasil diperbarui.", "success");
    } catch (requestError) {
      console.error("Gagal memperbarui status pesanan:", requestError);
      setPendingStatuses((current) => ({
        ...current,
        [order.id]: order.status,
      }));
      showToast(
        requestError.response?.data?.message ||
          "Gagal memperbarui status pesanan.",
        "error",
      );
    } finally {
      setSavingOrderId("");
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(loadOrders, 0);
    return () => window.clearTimeout(timer);
  }, [loadOrders]);

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#2563EB]">Admin / Pesanan</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Pesanan
          </h2>
          <p className="mt-2 text-slate-500">
            Pantau pesanan yang tercatat di database.
          </p>
        </div>
        <button
          type="button"
          onClick={loadOrders}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw size={17} className={isLoading ? "animate-spin" : ""} />
          Muat ulang
        </button>
      </div>

      {error && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <span>{error}</span>
          <button type="button" onClick={loadOrders} className="font-semibold underline">
            Coba lagi
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h3 className="font-bold text-slate-900">Daftar Pesanan</h3>
            <p className="mt-1 text-sm text-slate-500">{orders.length} pesanan dari database</p>
          </div>
          <ClipboardList className="text-[#2563EB]" size={22} />
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-slate-500">
            <LoaderCircle className="animate-spin" size={20} />
            Memuat pesanan...
          </div>
        ) : orders.length === 0 ? (
          <div className="px-6 py-16 text-center text-slate-500">
            Belum ada pesanan di database.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Nomor Pesanan</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Tanggal</th>
                  <th className="px-6 py-4 font-semibold">Total</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Kelola</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((order) => (
                  <tr key={order.id} className="text-slate-700">
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900">{order.id}</td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{order.customer?.name || "-"}</p>
                      <p className="text-xs text-slate-500">{order.customer?.email || "-"}</p>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">{formatDate(order.createdAt)}</td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium">{formatCurrency(order.total)}</td>
                    <td className="px-6 py-4">
                      <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status] || "bg-slate-100 text-slate-700"}`}>
                        {statusLabels[order.status] || order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex min-w-[250px] items-center gap-2">
                        <select
                          value={pendingStatuses[order.id] || order.status}
                          onChange={(event) =>
                            setPendingStatuses((current) => ({
                              ...current,
                              [order.id]: event.target.value,
                            }))
                          }
                          disabled={
                            savingOrderId === order.id ||
                            statusTransitions[order.status]?.length === 1
                          }
                          className="admin-select ui-control rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 disabled:bg-slate-50 disabled:text-slate-400"
                        >
                          {(statusTransitions[order.status] || [order.status]).map(
                            (status) => (
                              <option key={status} value={status}>
                                {statusLabels[status]}
                              </option>
                            ),
                          )}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleStatusSave(order)}
                          disabled={
                            savingOrderId === order.id ||
                            (pendingStatuses[order.id] || order.status) ===
                              order.status
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {savingOrderId === order.id ? (
                            <LoaderCircle size={14} className="animate-spin" />
                          ) : (
                            <Save size={14} />
                          )}
                          Simpan
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminOrders;
