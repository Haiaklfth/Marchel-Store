
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Package,
  Heart,
  ShoppingCart,
  ChevronRight,
  ClipboardList,
  MapPin,
  Mail,
  Phone,
  Pencil,
  Save,
  X,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../../contexts/authContext";
import { getOrders } from "../../services/orderService";

const PROFILE_KEY = "profile";

const emptyProfile = {
  name: "",
  email: "",
  phone: "",
  address: "",
};

function getSavedProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");

    return {
      ...emptyProfile,
      ...saved,
    };
  } catch {
    return emptyProfile;
  }
}

function getCount(key, countQuantity = false) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");

    if (!Array.isArray(data)) return 0;

    if (countQuantity) {
      return data.reduce(
        (total, item) => total + Number(item.quantity || 1),
        0
      );
    }

    return data.length;
  } catch {
    return 0;
  }
}

function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(emptyProfile);
  const [formData, setFormData] = useState(emptyProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [orderCount, setOrderCount] = useState(null);
  const [isOrderCountLoading, setIsOrderCountLoading] = useState(true);
  const [orderCountError, setOrderCountError] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadOrderCount = useCallback(async () => {
    setIsOrderCountLoading(true);
    setOrderCountError("");

    try {
      const orders = await getOrders();
      setOrderCount(Array.isArray(orders) ? orders.length : 0);
    } catch (requestError) {
      console.error("Gagal memuat jumlah pesanan:", requestError);
      setOrderCount(null);
      setOrderCountError(
        requestError.response?.data?.message ||
          "Jumlah pesanan tidak dapat dimuat.",
      );
    } finally {
      setIsOrderCountLoading(false);
    }
  }, []);

  useEffect(() => {
    const savedProfile = getSavedProfile();

    const profileTimer = window.setTimeout(() => {
      setProfile({
        ...savedProfile,
        name: user?.name || "",
        email: user?.email || "",
        role: user?.role || "",
      });
    }, 0);

    const updateLocalCounts = () => {
      setCartCount(getCount("cart", true));
      setWishlistCount(getCount("wishlist"));
    };

    const orderTimer = window.setTimeout(loadOrderCount, 0);
    updateLocalCounts();

    window.addEventListener("storage", updateLocalCounts);
    window.addEventListener("cartUpdated", updateLocalCounts);
    window.addEventListener("wishlistUpdated", updateLocalCounts);

    return () => {
      window.clearTimeout(profileTimer);
      window.clearTimeout(orderTimer);
      window.removeEventListener("storage", updateLocalCounts);
      window.removeEventListener("cartUpdated", updateLocalCounts);
      window.removeEventListener("wishlistUpdated", updateLocalCounts);
    };
  }, [loadOrderCount, user]);

  const handleEdit = () => {
    setFormData({ ...profile });
    setIsEditing(true);
    setMessage("");
    setError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setMessage("");
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      setError("Semua kolom wajib diisi.");
      return;
    }

    const normalizedProfile = {
      name: user?.name || "",
      email: user?.email || "",
      role: user?.role || "",
      phone: formData.phone.trim(),
      address: formData.address.trim(),
    };

    try {
      localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(normalizedProfile)
      );

      setProfile(normalizedProfile);
      setFormData(normalizedProfile);
      setIsEditing(false);
      setMessage("Profil berhasil disimpan.");
      setError("");
    } catch {
      setError("Profil gagal disimpan. Periksa penyimpanan browser kamu.");
    }
  };

  const handleCancel = () => {
    setFormData({ ...profile });
    setIsEditing(false);
    setError("");
    setMessage("");
  };

  const menuItems = [
    {
      title: "Riwayat Pesanan",
      description: "Lihat pesanan yang pernah kamu buat",
      icon: ClipboardList,
      count: isOrderCountLoading ? "..." : orderCount ?? "-",
      to: "/orders",
    },
    {
      title: "Keranjang Saya",
      description: "Produk yang siap kamu checkout",
      icon: ShoppingCart,
      count: cartCount,
      to: "/cart",
    },
    {
      title: "Wishlist",
      description: "Produk favorit yang kamu simpan",
      icon: Heart,
      count: wishlistCount,
      to: "/wishlist",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Profil Saya
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Kelola informasi akun dan aktivitas belanja kamu.
          </p>
        </div>

        {/* Profile header */}
        <section className="mb-8 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="h-28 bg-gradient-to-r from-blue-600 to-blue-400 sm:h-36" />

          <div className="px-5 pb-6 sm:px-8">
            <div className="-mt-10 mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-blue-600 shadow-sm">
              <UserRound size={34} />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h2 className="break-words text-xl font-bold text-gray-900">
                  {user?.name || "Pengguna Marchel Store"}
                </h2>
                <p className="mt-1 break-all text-sm text-gray-500">
                  {user?.email || "Lengkapi email profil kamu"}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                  <UserRound size={14} />
                  Akun {user?.role || "Pengguna"}
                </span>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={handleEdit}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Pencil size={16} />
                  Edit Profil
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Edit form / profile details */}
        <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900">
              Informasi Pribadi
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Data alamat akan digunakan untuk mengisi Checkout secara otomatis.
            </p>
          </div>

          {message && (
            <div
              role="status"
              className="mb-5 flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-700"
            >
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-5">
              <div>
                <label
                  htmlFor="profile-name"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Nama lengkap
                </label>
                <input
                  id="profile-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  readOnly
                  placeholder="Masukkan nama lengkap"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  id="profile-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  readOnly
                  placeholder="nama@email.com"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-phone"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Nomor HP
                </label>
                <input
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Contoh: 081234567890"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-address"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Alamat lengkap
                </label>
                <textarea
                  id="profile-address"
                  name="address"
                  autoComplete="street-address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Jalan, nomor rumah, kelurahan, kecamatan, kota, dan kode pos"
                  rows={4}
                  required
                  className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Save size={17} />
                  Simpan Perubahan
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  <X size={17} />
                  Batal
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <UserRound className="mt-0.5 shrink-0 text-gray-400" size={19} />
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">Nama lengkap</p>
                  <p className="mt-1 break-words font-medium text-gray-900">
                    {user?.name || "Belum diisi"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 shrink-0 text-gray-400" size={19} />
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="mt-1 break-all font-medium text-gray-900">
                    {user?.email || "Belum diisi"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 shrink-0 text-gray-400" size={19} />
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">Nomor HP</p>
                  <p className="mt-1 break-words font-medium text-gray-900">
                    {profile.phone || "Belum diisi"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 shrink-0 text-gray-400" size={19} />
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">Alamat lengkap</p>
                  <p className="mt-1 whitespace-pre-line break-words font-medium text-gray-900">
                    {profile.address || "Belum diisi"}
                  </p>
                </div>
              </div>

              {!user?.name && (
                <p className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
                  Lengkapi profil kamu agar informasi penerima lebih praktis saat checkout.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Activity summary */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Package size={22} />
            </div>
            <p className="text-sm text-gray-500">Total Pesanan</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {isOrderCountLoading ? "..." : orderCount ?? "-"}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <ShoppingCart size={22} />
            </div>
            <p className="text-sm text-gray-500">Item Keranjang</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {cartCount}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
              <Heart size={22} />
            </div>
            <p className="text-sm text-gray-500">Produk Wishlist</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {wishlistCount}
            </p>
          </div>
        </div>

        {orderCountError && (
          <div className="mb-8 flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span>{orderCountError}</span>
            <button
              type="button"
              onClick={loadOrderCount}
              className="font-semibold underline"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* Activity navigation */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
            <h2 className="font-bold text-gray-900">Aktivitas Saya</h2>
            <p className="mt-1 text-sm text-gray-500">
              Akses cepat ke aktivitas belanja kamu.
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center gap-4 px-5 py-4 transition hover:bg-gray-50 sm:px-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-gray-900">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.description}
                    </p>
                  </div>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-semibold text-gray-700">
                    {item.count}
                  </span>

                  <ChevronRight size={20} className="shrink-0 text-gray-400" />
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mt-6 text-center">
          <Link
            to="/product"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Mulai Belanja
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Profile;
