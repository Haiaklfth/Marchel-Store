import { getProductImage } from "../../utils/productImage";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/authContext";
import { createOrder } from "../../services/orderService";
import { useToast } from "../../contexts/useToast";

const formatRupiah = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(number);

const shippingOptions = [
  { id: "regular", name: "Reguler", estimate: "2–4 hari", price: 15000 },
  { id: "express", name: "Express", estimate: "1–2 hari", price: 25000 },
  { id: "same-day", name: "Same Day", estimate: "Hari ini", price: 35000 },
];

const paymentOptions = [
  { id: "transfer", name: "Transfer Bank" },
];

function Checkout() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [cart] = useState(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });
  const [shippingId, setShippingId] = useState("regular");
  const [paymentMethod, setPaymentMethod] = useState("transfer");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
  });

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
    try {
      const savedProfile = JSON.parse(localStorage.getItem("profile") || "{}");

      if (active) {
        setForm((previousForm) => ({
          ...previousForm,
          name: user?.name || previousForm.name,
          phone: savedProfile.phone || previousForm.phone,
          address: savedProfile.address || previousForm.address,
        }));
      }
    } catch (error) {
      console.error("Gagal memuat profil:", error);
    }
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [user]);

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + Number(item.price || 0) * Number(item.quantity || 1),
        0,
      ),
    [cart],
  );

  const selectedShipping = shippingOptions.find(
    (option) => option.id === shippingId,
  );

  const shippingCost = cart.length > 0 ? selectedShipping.price : 0;
  const total = subtotal + shippingCost;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (cart.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const order = await createOrder({
        items: cart.map((item) => ({
          productId: item.id,
          quantity: Number(item.quantity) || 1,
        })),
        shippingId,
        paymentMethod,
        ...form,
      });

      localStorage.removeItem("cart");
      window.dispatchEvent(new Event("cartUpdated"));

      navigate(`/order-success/${encodeURIComponent(order.id)}`, {
        state: {
          order: {
            ...order,
            customer: { name: form.name, email: user?.email },
            shipping: selectedShipping,
            paymentMethod,
            shippingCost,
            subtotal: total - shippingCost,
          },
        },
      });
    } catch (error) {
      console.error("Gagal membuat pesanan:", error);
      const message =
        error.response?.data?.message ||
        "Pesanan gagal dibuat. Keranjang kamu tetap tersimpan.";
      setSubmitError(message);
      showToast(message, "error");
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          Keranjang Kamu Kosong
        </h1>

        <p className="mt-3 text-gray-500">
          Tambahkan produk ke keranjang sebelum melanjutkan checkout.
        </p>

        <Link
          to="/product"
          className="mt-7 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Belanja Sekarang
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-medium text-blue-600">
          Marchel Store / Checkout
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
          Checkout
        </h1>

        <p className="mt-2 text-gray-500">
          Lengkapi informasi pengiriman dan periksa pesanan kamu.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {submitError && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {submitError}
          </div>
        )}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
              <h2 className="text-xl font-bold text-gray-900">
                Informasi Penerima
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Masukkan data penerima pesanan.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="Nama penerima"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Nomor Telepon
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                    placeholder="08xxxxxxxxxx"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="address"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Alamat Lengkap
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    autoComplete="street-address"
                    rows={3}
                    placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan..."
                    className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Kota / Kabupaten
                  </label>
                  <input
                    id="city"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    autoComplete="address-level2"
                    placeholder="Contoh: Depok"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="postalCode"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Kode Pos
                  </label>
                  <input
                    id="postalCode"
                    name="postalCode"
                    value={form.postalCode}
                    onChange={handleChange}
                    required
                    inputMode="numeric"
                    autoComplete="postal-code"
                    placeholder="Contoh: 164xx"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="notes"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Catatan untuk Kurir{" "}
                    <span className="font-normal text-gray-400">
                      (opsional)
                    </span>
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={2}
                    placeholder="Contoh: rumah pagar hitam"
                    className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
              <h2 className="text-xl font-bold text-gray-900">
                Pilih Pengiriman
              </h2>

              <div className="mt-5 space-y-3">
                {shippingOptions.map((option) => (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                      shippingId === option.id
                        ? "border-blue-500 bg-blue-50/60"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      value={option.id}
                      checked={shippingId === option.id}
                      onChange={() => setShippingId(option.id)}
                      className="h-4 w-4 accent-blue-600"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-gray-900">
                        {option.name}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Estimasi {option.estimate}
                      </p>
                    </div>

                    <span className="shrink-0 text-sm font-semibold text-gray-900">
                      {formatRupiah(option.price)}
                    </span>
                  </label>
                ))}
              </div>

              <p className="mt-4 text-xs text-gray-400">
                Ongkir dan estimasi di atas merupakan data simulasi, bukan tarif
                kurir aktual.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
              <h2 className="text-xl font-bold text-gray-900">
                Metode Pembayaran
              </h2>

              <div className="mt-5 space-y-3">
                {paymentOptions.map((option) => (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                      paymentMethod === option.id
                        ? "border-blue-500 bg-blue-50/60"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={option.id}
                      checked={paymentMethod === option.id}
                      onChange={() => setPaymentMethod(option.id)}
                      className="h-4 w-4 accent-blue-600"
                    />

                    <span className="font-medium text-gray-800">
                      {option.name}
                    </span>
                  </label>
                ))}
              </div>

              <p className="mt-4 text-xs text-gray-400">
                Pembayaran dilakukan melalui transfer bank manual. Pesanan
                tetap menunggu pembayaran sampai diverifikasi oleh admin.
                Midtrans belum terintegrasi.
              </p>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-gray-900">
              Ringkasan Pesanan
            </h2>

            <div className="mt-5 space-y-4">
              {cart.map((item, index) => (
                <div
                  key={`${item.id}-${item.selectedColor || ""}-${item.selectedSize || ""}-${index}`}
                  className="flex gap-3"
                >
                  <img
                    src={getProductImage(item.name, item.image)}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = "/images/products/placeholder.webp";
                    }}
                    alt={item.name}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-xl bg-gray-100 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-semibold text-gray-900">
                      {item.name}
                    </p>

                    {item.selectedColor && (
                      <p className="mt-1 text-xs text-gray-500">
                        Warna: {item.selectedColor}
                      </p>
                    )}

                    {item.selectedSize && (
                      <p className="mt-1 text-xs text-gray-500">
                        Varian: {item.selectedSize}
                      </p>
                    )}

                    <p className="mt-1 text-xs text-gray-500">
                      Qty: {item.quantity || 1}
                    </p>

                    <p className="mt-2 text-sm font-semibold text-blue-600">
                      {formatRupiah(
                        Number(item.price || 0) * Number(item.quantity || 1),
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="my-5 border-t border-dashed border-gray-200" />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-3 text-gray-600">
                <span>Subtotal Produk</span>
                <span className="font-medium text-gray-900">
                  {formatRupiah(subtotal)}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-gray-600">
                <span>Ongkos Kirim</span>
                <span className="font-medium text-gray-900">
                  {formatRupiah(shippingCost)}
                </span>
              </div>
            </div>

            <div className="my-5 border-t border-gray-200" />

            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-gray-900">
                Total Pembayaran
              </span>
              <span className="text-xl font-bold text-blue-600">
                {formatRupiah(total)}
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Memproses..." : "Buat Pesanan"}
            </button>

            <Link
              to="/cart"
              className="mt-3 block text-center text-sm font-medium text-gray-500 transition hover:text-blue-600"
            >
              Kembali ke Keranjang
            </Link>

            <p className="mt-5 text-center text-xs leading-5 text-gray-400">
              Pastikan alamat dan detail pesanan sudah benar sebelum
              melanjutkan.
            </p>
          </aside>
        </div>
      </form>
    </section>
  );
}

export default Checkout;
