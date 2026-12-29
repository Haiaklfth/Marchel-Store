
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  ArrowRight,
  CalendarDays,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";
import { getOrders } from "../../services/orderService";

const formatRupiah = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(number) || 0);

const formatDate = (date) => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return parsedDate.toLocaleString("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
  });
};

const getStatusStyle = (status) => {
  switch (status) {
    case "COMPLETED":
      return "bg-green-50 text-green-700";

    case "CANCELLED":
      return "bg-red-50 text-red-700";

    case "PROCESSING":
      return "bg-blue-50 text-blue-700";

    case "SHIPPED":
      return "bg-purple-50 text-purple-700";

    case "PENDING":
      return "bg-amber-50 text-amber-700";

    case "PAID":
      return "bg-blue-50 text-blue-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
};

const statusLabels = {
  PENDING: "Menunggu Pembayaran",
  PAID: "Dibayar",
  PROCESSING: "Diproses",
  SHIPPED: "Dikirim",
  COMPLETED: "Selesai",
  CANCELLED: "Dibatalkan",
};

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      setOrders(await getOrders());
    } catch (error) {
      console.error("Gagal memuat riwayat pesanan:", error);
      setError(
        error.response?.data?.message ||
          "Gagal memuat riwayat pesanan. Silakan coba lagi.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(loadOrders, 0);
    return () => window.clearTimeout(timer);
  }, [loadOrders]);

  const toggleDetails = (orderId) => {
    setExpandedOrder((currentId) =>
      currentId === orderId ? null : orderId
    );
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* HEADER */}
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">
            Marchel Store / Pesanan
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            Riwayat Pesanan
          </h1>

          <p className="mt-3 text-gray-500">
            Pantau pesanan dan lihat kembali detail transaksi kamu.
          </p>
        </div>

        <div className="mb-6 flex justify-end">
          <button
            type="button"
            onClick={loadOrders}
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 disabled:opacity-60"
          >
            <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
            Muat ulang
          </button>
        </div>

        {error && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span>{error}</span>
            <button type="button" onClick={loadOrders} className="font-semibold underline">
              Coba lagi
            </button>
          </div>
        )}

        {/* ORDER COUNT */}
        <div className="mb-6 flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <ClipboardList size={24} />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Total pesanan
            </p>

            <p className="text-2xl font-bold text-gray-900">
              {orders.length}
            </p>
          </div>
        </div>

        {/* EMPTY STATE */}
        {isLoading ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center text-gray-500">
            <LoaderCircle className="mx-auto animate-spin" size={28} />
            <p className="mt-4">Memuat riwayat pesanan...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <Package size={36} />
            </div>

            <h2 className="mt-6 text-xl font-bold text-gray-900">
              Belum Ada Pesanan
            </h2>

            <p className="mx-auto mt-3 max-w-md leading-6 text-gray-500">
              Pesanan yang kamu buat akan muncul di halaman ini.
              Yuk, cari produk yang kamu butuhkan!
            </p>

            <Link
              to="/product"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <ShoppingBag size={18} />
              Mulai Belanja
            </Link>
          </div>
        ) : (
          /* ORDER LIST */
          <div className="space-y-5">
            {orders.map((order, index) => {
              const items = Array.isArray(order.items)
                ? order.items
                : [];

              const isExpanded = expandedOrder === order.id;

              return (
                <article
                  key={order.id || `order-${index}`}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                >
                  {/* ORDER HEADER */}
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <Package size={21} />
                          </span>

                          <div>
                            <p className="text-xs text-gray-500">
                              Nomor Pesanan
                            </p>

                            <p className="mt-1 font-bold text-gray-900">
                              {order.id || "-"}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                          <CalendarDays size={16} />
                          <span>{formatDate(order.createdAt)}</span>
                        </div>
                      </div>

                      <span
                        className={`w-fit rounded-full px-3 py-2 text-xs font-semibold ${getStatusStyle(
                          order.status
                        )}`}
                      >
                        {statusLabels[order.status] || order.status || "Status tidak diketahui"}
                      </span>
                    </div>

                    {/* PRODUCT PREVIEW */}
                    <div className="mt-6 border-t border-gray-100 pt-5">
                      <div className="space-y-4">
                        {items.slice(0, 2).map((item, itemIndex) => (
                          <div
                            key={`${item.id}-${itemIndex}`}
                            className="flex items-center gap-4"
                          >
                            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                              <img
                                src={item.image}
                                alt={item.name || "Produk"}
                                loading="lazy"
                                className="h-full w-full object-contain p-2"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-gray-900">
                                {item.name || "Produk"}
                              </p>

                              <p className="mt-1 text-sm text-gray-500">
                                Qty: {Number(item.quantity) || 1}
                              </p>
                            </div>

                            <p className="shrink-0 text-sm font-semibold text-gray-900">
                              {formatRupiah(
                                Number(item.price) *
                                  (Number(item.quantity) || 1)
                              )}
                            </p>
                          </div>
                        ))}

                        {items.length > 2 && (
                          <p className="text-sm text-gray-500">
                            +{items.length - 2} produk lainnya
                          </p>
                        )}

                        {items.length === 0 && (
                          <p className="text-sm text-gray-500">
                            Detail produk tidak tersedia.
                          </p>
                        )}
                      </div>
                    </div>

                    {/* TOTAL & ACTION */}
                    <div className="mt-6 flex flex-col gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm text-gray-500">
                          Total Pembayaran
                        </p>

                        <p className="mt-1 text-xl font-bold text-blue-600">
                          {formatRupiah(order.total)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleDetails(order.id)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                      >
                        {isExpanded
                          ? "Tutup Detail"
                          : "Lihat Detail"}

                        {isExpanded ? (
                          <ChevronUp size={18} />
                        ) : (
                          <ChevronDown size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* EXPANDED DETAILS */}
                  {isExpanded && (
                    <div className="border-t border-gray-200 bg-gray-50 p-5 sm:p-6">
                      <h3 className="font-bold text-gray-900">
                        Detail Pesanan
                      </h3>

                      <div className="mt-4 space-y-3">
                        {items.map((item, itemIndex) => (
                          <div
                            key={`${item.id}-${itemIndex}`}
                            className="flex flex-col gap-1 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div>
                              <p className="font-medium text-gray-900">
                                {item.name || "Produk"}
                              </p>

                              {item.selectedColor && (
                                <p className="mt-1 text-sm text-gray-500">
                                  Warna: {item.selectedColor}
                                </p>
                              )}

                              {item.selectedSize && (
                                <p className="mt-1 text-sm text-gray-500">
                                  Varian: {item.selectedSize}
                                </p>
                              )}

                              <p className="mt-1 text-sm text-gray-500">
                                {formatRupiah(item.price)} ×{" "}
                                {Number(item.quantity) || 1}
                              </p>
                            </div>

                            <p className="font-semibold text-gray-900">
                              {formatRupiah(
                                Number(item.price) *
                                  (Number(item.quantity) || 1)
                              )}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                        {/* CUSTOMER */}
                        <div className="rounded-xl border border-gray-200 bg-white p-4">
                          <h4 className="font-semibold text-gray-900">
                            Informasi Penerima
                          </h4>

                          <div className="mt-3 space-y-2 text-sm text-gray-600">
                            <p>{order.customer?.name || "-"}</p>
                            <p>{order.customer?.phone || "-"}</p>
                            <p>{order.customer?.address || "-"}</p>
                            <p>
                              {order.customer?.city || "-"}
                              {order.customer?.postalCode
                                ? `, ${order.customer.postalCode}`
                                : ""}
                            </p>

                            {order.customer?.notes && (
                              <p>
                                Catatan: {order.customer.notes}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* SHIPPING & PAYMENT */}
                        <div className="rounded-xl border border-gray-200 bg-white p-4">
                          <h4 className="font-semibold text-gray-900">
                            Pengiriman & Pembayaran
                          </h4>

                          <div className="mt-3 space-y-3 text-sm">
                            <div className="flex justify-between gap-3">
                              <span className="text-gray-500">
                                Pengiriman
                              </span>

                              <span className="text-right font-medium text-gray-900">
                                {order.shipping?.name || "-"}
                              </span>
                            </div>

                            <div className="flex justify-between gap-3">
                              <span className="text-gray-500">
                                Pembayaran
                              </span>

                              <span className="text-right font-medium text-gray-900">
                                {order.paymentMethod === "transfer"
                                  ? "Transfer Bank"
                                  : order.paymentMethod === "ewallet"
                                    ? "E-Wallet"
                                    : order.paymentMethod === "cod"
                                      ? "Bayar di Tempat (COD)"
                                      : order.paymentMethod || "-"}
                              </span>
                            </div>

                            <div className="flex justify-between gap-3">
                              <span className="text-gray-500">
                                Subtotal
                              </span>

                              <span className="font-medium text-gray-900">
                                {formatRupiah(order.subtotal)}
                              </span>
                            </div>

                            <div className="flex justify-between gap-3">
                              <span className="text-gray-500">
                                Ongkos Kirim
                              </span>

                              <span className="font-medium text-gray-900">
                                {formatRupiah(order.shippingCost)}
                              </span>
                            </div>

                            <div className="flex justify-between gap-3 border-t border-gray-100 pt-3">
                              <span className="font-semibold text-gray-900">
                                Total
                              </span>

                              <span className="font-bold text-blue-600">
                                {formatRupiah(order.total)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* BOTTOM ACTION */}
        {orders.length > 0 && (
          <div className="mt-8 text-center">
            <Link
              to="/product"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <ShoppingBag size={18} />
              Belanja Lagi
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default OrderHistory;
