
import { useLocation, Link } from "react-router-dom";
import {
  CheckCircle2,
  Package,
  MapPin,
  CreditCard,
  ArrowRight,
  ShoppingBag,
  ClipboardList,
} from "lucide-react";

const formatRupiah = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(number) || 0);

const paymentLabels = {
  transfer: "Transfer Bank",
  ewallet: "E-Wallet",
  cod: "Bayar di Tempat (COD)",
};

const statusLabels = {
  PENDING: "Menunggu Pembayaran",
  PAID: "Dibayar",
  PROCESSING: "Diproses",
  SHIPPED: "Dikirim",
  COMPLETED: "Selesai",
  CANCELLED: "Dibatalkan",
};

const getStatusBadgeStyle = (status) => {
  switch (status) {
    case "PAID":
    case "PROCESSING":
      return "bg-blue-50 text-blue-700";

    case "SHIPPED":
      return "bg-purple-50 text-purple-700";

    case "COMPLETED":
      return "bg-green-50 text-green-700";

    case "CANCELLED":
      return "bg-red-50 text-red-700";

    default:
      return "bg-amber-50 text-amber-700";
  }
};

const getPaymentMessage = (paymentMethod) => {
  if (paymentMethod === "cod") {
    return "Pembayaran dilakukan saat pesanan diterima.";
  }

  return "Ini merupakan konfirmasi pesanan dari simulasi frontend. Pembayaran belum diproses secara nyata.";
};

function OrderSuccess() {
  const location = useLocation();

  const order = location.state?.order || null;

  if (!order) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
          <ClipboardList size={36} className="text-gray-400" />
        </div>

        <h1 className="mt-6 text-2xl font-bold text-gray-900">
          Pesanan Tidak Ditemukan
        </h1>

        <p className="mt-3 text-gray-500">
          Belum ada informasi pesanan yang bisa ditampilkan.
          Silakan periksa riwayat pesanan kamu.
        </p>

        <Link
          to="/product"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <ShoppingBag size={18} />
          Mulai Belanja
        </Link>
      </section>
    );
  }

  const customer = order.customer || {};
  const items = Array.isArray(order.items) ? order.items : [];
  const shipping = order.shipping || {};
  const subtotal = Number(order.subtotal) || 0;
  const shippingCost = Number(order.shippingCost) || 0;
  const total = Number(order.total) || subtotal + shippingCost;

  const orderDate = order.createdAt
    ? new Date(order.createdAt).toLocaleString("id-ID", {
        dateStyle: "long",
        timeStyle: "short",
      })
    : "-";

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* SUCCESS HEADER */}
        <div className="rounded-3xl border border-gray-100 bg-white px-5 py-10 text-center shadow-sm sm:px-10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
            <CheckCircle2
              size={48}
              strokeWidth={1.8}
              className="text-green-600"
            />
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-green-600">
            Pesanan Berhasil Dibuat
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            Terima Kasih!
          </h1>

          <p className="mx-auto mt-3 max-w-lg leading-7 text-gray-500">
            Pesanan kamu sudah tercatat di Marchel Store.
            Simpan nomor pesanan berikut untuk referensi transaksi.
          </p>

          <div className="mx-auto mt-6 inline-flex flex-col items-center rounded-2xl bg-gray-50 px-6 py-4">
            <span className="text-sm text-gray-500">
              Nomor Pesanan
            </span>

            <span className="mt-1 text-xl font-bold tracking-wide text-blue-600">
              {order.id || "-"}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <span
              className={`rounded-full px-4 py-2 text-sm font-medium ${getStatusBadgeStyle(
                order.status
              )}`}
            >
              {statusLabels[order.status] || order.status || "Menunggu Pembayaran"}
            </span>

            <span className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-600">
              {orderDate}
            </span>
          </div>
        </div>

        {/* ORDER DETAILS */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* PRODUCTS */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Package size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Detail Pesanan
                  </h2>
                  <p className="text-sm text-gray-500">
                    {items.length} jenis produk
                  </p>
                </div>
              </div>

              <div className="mt-6 divide-y divide-gray-100">
                {items.map((item, index) => (
                  <div
                    key={`${item.id}-${item.selectedColor || ""}-${item.selectedSize || ""}-${index}`}
                    className="flex gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                      <img
                        src={item.image}
                        alt={item.name || "Produk"}
                        className="h-full w-full object-contain p-2"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {item.name || "Produk"}
                      </h3>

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
                        Jumlah: {Number(item.quantity) || 1}
                      </p>

                      <p className="mt-2 font-semibold text-blue-600">
                        {formatRupiah(
                          Number(item.price) *
                            (Number(item.quantity) || 1)
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SHIPPING ADDRESS */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <MapPin size={22} />
                </div>

                <h2 className="text-lg font-bold text-gray-900">
                  Alamat Pengiriman
                </h2>
              </div>

              <div className="mt-5">
                <p className="font-semibold text-gray-900">
                  {customer.name || "-"}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {customer.phone || "-"}
                </p>

                <p className="mt-3 leading-6 text-gray-600">
                  {customer.address || "-"}
                </p>

                <p className="mt-1 text-gray-600">
                  {customer.city || "-"}
                  {customer.postalCode
                    ? `, ${customer.postalCode}`
                    : ""}
                </p>

                {customer.notes && (
                  <p className="mt-3 rounded-xl bg-gray-50 p-3 text-sm text-gray-600">
                    <span className="font-semibold">
                      Catatan kurir:
                    </span>{" "}
                    {customer.notes}
                  </p>
                )}
              </div>
            </div>

            {/* SHIPPING & PAYMENT */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <CreditCard size={22} />
                </div>

                <h2 className="text-lg font-bold text-gray-900">
                  Pengiriman & Pembayaran
                </h2>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">
                    Layanan pengiriman
                  </span>
                  <span className="text-right font-medium text-gray-900">
                    {shipping.name || "-"}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">
                    Estimasi pengiriman
                  </span>
                  <span className="text-right font-medium text-gray-900">
                    {shipping.estimate || "-"}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">
                    Metode pembayaran
                  </span>
                  <span className="text-right font-medium text-gray-900">
                    {paymentLabels[order.paymentMethod] ||
                      order.paymentMethod ||
                      "-"}
                  </span>
                </div>
              </div>

              <p
                className={`mt-5 rounded-xl p-4 text-sm leading-6 ${
                  order.paymentMethod === "cod"
                    ? "bg-blue-50 text-blue-800"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {getPaymentMessage(order.paymentMethod)}
              </p>
            </div>
          </div>

          {/* PAYMENT SUMMARY */}
          <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-gray-900">
              Ringkasan Pembayaran
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-gray-500">
                  Subtotal produk
                </span>
                <span className="text-right font-medium text-gray-900">
                  {formatRupiah(subtotal)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">
                  Ongkos kirim
                </span>
                <span className="text-right font-medium text-gray-900">
                  {formatRupiah(shippingCost)}
                </span>
              </div>
            </div>

            <div className="my-5 border-t border-gray-200" />

            <div className="flex items-start justify-between gap-3">
              <span className="font-semibold text-gray-900">
                Total Pembayaran
              </span>

              <span className="text-right text-xl font-bold text-blue-600">
                {formatRupiah(total)}
              </span>
            </div>

            <Link
              to="/product"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              <ShoppingBag size={18} />
              Belanja Lagi
            </Link>

            <Link
              to="/"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Kembali ke Beranda
              <ArrowRight size={17} />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default OrderSuccess;
