import { ShoppingCart, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "../../contexts/ToastContext";
import { useCatalogProducts } from "../../hooks/useCatalogProducts";

function BestSeller() {
  const { showToast } = useToast();
  const { products, loading, error } = useCatalogProducts();
  const bestSellerProducts = [...products]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, 5);

  const handleAddToCart = (product) => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");

      if (!Array.isArray(savedCart)) {
        throw new Error("Format keranjang tidak valid");
      }

      const existingIndex = savedCart.findIndex(
        (item) =>
          String(item.id) === String(product.id) &&
          !item.selectedColor &&
          !item.selectedSize,
      );

      let updatedCart;

      if (existingIndex !== -1) {
        const existingQuantity = Number(savedCart[existingIndex].quantity || 1);

        if (existingQuantity >= product.stock) {
          showToast("Stok produk sudah mencapai batas.", "error");
          return;
        }

        updatedCart = [...savedCart];
        updatedCart[existingIndex] = {
          ...updatedCart[existingIndex],
          quantity: Math.min(existingQuantity + 1, product.stock),
        };
      } else {
        updatedCart = [
          ...savedCart,
          {
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.image,
            quantity: 1,
            stock: product.stock,
            selectedColor: "",
            selectedSize: "",
          },
        ];
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("cartUpdated"));
      showToast(`${product.name} berhasil ditambahkan ke keranjang!`, "success");
    } catch (requestError) {
      console.error("Gagal menambahkan produk ke keranjang:", requestError);
      showToast("Gagal menambahkan produk. Silakan coba lagi.", "error");
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <TrendingUp className="text-blue-600" size={22} />
            <p className="font-semibold text-blue-600">Paling Populer</p>
          </div>
          <h2 className="text-3xl font-bold text-slate-900">
            Produk Terlaris
          </h2>
          <p className="mt-2 text-slate-500">
            Produk yang paling banyak dibeli pelanggan kami.
          </p>
        </div>

        <Link
          to="/product"
          className="shrink-0 font-medium text-blue-600 transition hover:text-blue-700"
        >
          Lihat Semua →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
        {loading && (
          <p className="col-span-full text-center text-slate-500">
            Memuat produk...
          </p>
        )}

        {!loading && error && (
          <p className="col-span-full text-center text-red-500">{error}</p>
        )}

        {!loading && !error && bestSellerProducts.length === 0 && (
          <p className="col-span-full text-center text-slate-500">
            Belum ada produk tersedia.
          </p>
        )}

        {!loading &&
          !error &&
          bestSellerProducts.map((product, index) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Link
                to={`/product/${product.id}`}
                className="relative flex h-48 items-center justify-center bg-slate-50"
              >
                <div className="absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  #{index + 1}
                </div>
                <img
                  src={product.image || "/images/products/placeholder.webp"}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = "/images/products/placeholder.webp";
                  }}
                  alt={product.name}
                  className="h-full w-full object-contain p-5 transition duration-300 group-hover:scale-105"
                />
              </Link>

              <div className="p-5">
                <Link
                  to={`/product/${product.id}`}
                  className="mb-3 block font-semibold text-slate-900 hover:text-blue-600"
                >
                  {product.name}
                </Link>

                <div className="mb-3 flex items-center gap-1 text-sm">
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500">
                    {product.reviews.toLocaleString("id-ID")} review
                  </span>
                </div>

                <p className="mb-4 text-lg font-bold text-blue-600">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>

                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-600 px-4 py-3 font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
                >
                  <ShoppingCart size={18} />
                  Keranjang
                </button>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}

export default BestSeller;
