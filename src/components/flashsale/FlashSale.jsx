
import { useEffect, useState } from "react";
import { Clock, ShoppingCart } from "lucide-react";
import { useToast } from "../../contexts/ToastContext";
import { useCatalogProducts } from "../../hooks/useCatalogProducts";

const SALE_DURATION = 3 * 60 * 60 ; // Untuk testing. Ganti ke 3 * 60 * 60 setelah selesai.
const TIMER_KEY = "marchelFlashSaleEnd";
const PERIOD_KEY = "marchelFlashSalePeriod";
const SELECTION_KEY = "marchelFlashSaleSelection";

const formatRupiah = (value) =>
  `Rp ${Number(value).toLocaleString("id-ID")}`;

function shuffleProducts(items) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function createSaleSelection(catalog) {
  return shuffleProducts(catalog)
    .slice(0, Math.min(4, catalog.length))
    .map((product) => ({
      id: product.id,
      discount: Math.floor(Math.random() * 21) + 15,
    }));
}

function readSaleState(catalog) {
  try {
    const savedEnd = Number(localStorage.getItem(TIMER_KEY));
    const savedPeriod = Number(localStorage.getItem(PERIOD_KEY));
    const savedSelection = JSON.parse(
      localStorage.getItem(SELECTION_KEY) || "null"
    );

    const validSelection =
      Array.isArray(savedSelection) &&
      savedSelection.length > 0 &&
      savedSelection.every((entry) =>
        catalog.some(
          (product) => String(product.id) === String(entry.id)
        )
      );

    if (
      savedEnd > Date.now() &&
      Number.isFinite(savedEnd) &&
      validSelection
    ) {
      return {
        endTime: savedEnd,
        period: Number.isFinite(savedPeriod) ? savedPeriod : 0,
        selection: savedSelection,
      };
    }
  } catch (error) {
    console.error("Gagal membaca Flash Sale:", error);
  }

  return {
    endTime: Date.now() + SALE_DURATION * 1000,
    period: 0,
    selection: createSaleSelection(catalog),
  };
}

function FlashSale() {
  const { showToast } = useToast();
  const { products, loading, error } = useCatalogProducts();

  const [sale, setSale] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [addingProduct, setAddingProduct] = useState(null);

  useEffect(() => {
    if (products.length === 0 || sale) return undefined;

    const initializeSale = window.setTimeout(() => {
      setSale(readSaleState(products));
    }, 0);

    return () => window.clearTimeout(initializeSale);
  }, [products, sale]);

  useEffect(() => {
    if (!sale) return;

    try {
      localStorage.setItem(TIMER_KEY, String(sale.endTime));
      localStorage.setItem(PERIOD_KEY, String(sale.period));
      localStorage.setItem(
        SELECTION_KEY,
        JSON.stringify(sale.selection)
      );
    } catch (error) {
      console.error("Gagal menyimpan periode Flash Sale:", error);
    }
  }, [sale]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const currentTime = Date.now();
      setNow(currentTime);

      setSale((previous) => {
        if (!previous || products.length === 0) return previous;

        if (currentTime < previous.endTime) {
          return previous;
        }

        const elapsedPeriods = Math.max(
          1,
          Math.floor(
            (currentTime - previous.endTime) /
              (SALE_DURATION * 1000)
          ) + 1
        );

        return {
          endTime:
            previous.endTime +
            elapsedPeriods * SALE_DURATION * 1000,
          period: previous.period + elapsedPeriods,
          selection: createSaleSelection(products),
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [products]);

  const remaining = sale
    ? Math.max(0, Math.ceil((sale.endTime - now) / 1000))
    : 0;

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const flashSaleProducts = (sale?.selection || [])
    .map((selection) => {
      const product = products.find(
        (item) => String(item.id) === String(selection.id)
      );

      if (!product) return null;

      const originalPrice = Number(product.price) || 0;
      const discount = selection.discount;
      const salePrice = Math.round(
        originalPrice * (1 - discount / 100)
      );

      return {
        ...product,
        originalPrice,
        price: salePrice,
        discount,
        stock: Number(product.stock ?? 10),
      };
    })
    .filter(Boolean);

  const handleAddToCart = (product) => {
    if (product.stock <= 0) {
      showToast("Maaf, produk ini sedang habis.", "error");
      return;
    }

    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      if (!Array.isArray(savedCart)) {
        throw new Error("Data keranjang tidak valid.");
      }

      const cart = [...savedCart];

      const existingIndex = cart.findIndex(
        (item) =>
          String(item.id) === String(product.id) &&
          !item.selectedColor &&
          !item.selectedSize
      );

      if (existingIndex !== -1) {
        const currentQuantity = Number(
          cart[existingIndex].quantity || 1
        );

        if (currentQuantity >= product.stock) {
          showToast("Jumlah produk sudah mencapai batas stok.", "error");
          return;
        }

        cart[existingIndex] = {
          ...cart[existingIndex],
          price: product.price,
          quantity: currentQuantity + 1,
        };
      } else {
        cart.push({
          ...product,
          quantity: 1,
          selectedColor: "",
          selectedSize: "",
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cartUpdated"));

      setAddingProduct(product.id);
      showToast(`${product.name} berhasil ditambahkan ke keranjang!`, "success");
      window.setTimeout(() => setAddingProduct(null), 300);
    } catch (error) {
      console.error("Gagal menambahkan produk Flash Sale ke keranjang:", error);
      showToast("Gagal menambahkan produk. Silakan coba lagi.", "error");
      setAddingProduct(null);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="text-2xl">🔥</span>
            <p className="font-semibold text-red-500">Flash Sale</p>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Diskon Besar Hari Ini
          </h2>

          <p className="mt-2 text-slate-500">
            Jangan sampai kehabisan!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Clock className="text-red-500" size={22} />

          <div className="flex items-center gap-2">
            {[hours, minutes, seconds].map((value, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="rounded-lg bg-red-500 px-3 py-2 text-lg font-bold text-white">
                  {String(value).padStart(2, "0")}
                </div>

                {index < 2 && (
                  <span className="font-bold text-red-500">:</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PRODUCTS FROM MAIN CATALOG */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {loading && (
          <p className="col-span-full text-center text-slate-500">
            Memuat produk...
          </p>
        )}

        {!loading && error && (
          <p className="col-span-full text-center text-red-500">{error}</p>
        )}

        {!loading && !error && flashSaleProducts.length === 0 && (
          <p className="col-span-full text-center text-slate-500">
            Belum ada produk tersedia.
          </p>
        )}

        {flashSaleProducts.map((product) => (
          <div
            key={product.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative flex h-52 items-center justify-center bg-slate-50">
              <span className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
                -{product.discount}%
              </span>

              <img
                src={product.image || "/images/products/placeholder.webp"}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "/images/products/placeholder.webp";
                }}
                alt={product.name}
                className="h-full w-full object-contain p-6"
              />
            </div>

            <div className="p-5">
              <h3 className="mb-3 font-semibold text-slate-900">
                {product.name}
              </h3>

              <p className="text-xl font-bold text-blue-600">
                {formatRupiah(product.price)}
              </p>

              <p className="mt-1 text-sm text-slate-400 line-through">
                {formatRupiah(product.originalPrice)}
              </p>

              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-slate-500">
                    Stok tersisa
                  </span>

                  <span className="font-semibold text-red-500">
                    {product.stock}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-red-500"
                    style={{
                      width: `${Math.min(
                        100,
                        (product.stock / 20) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAddToCart(product)}
                disabled={
                  addingProduct === product.id ||
                  product.stock <= 0
                }
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <ShoppingCart size={18} />

                {addingProduct === product.id
                  ? "Ditambahkan"
                  : "Tambah ke Keranjang"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FlashSale;
