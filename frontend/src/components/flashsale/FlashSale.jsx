import { useEffect, useState } from "react";
import { Clock3, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "../../contexts/useToast";
import { useCatalogProducts } from "../../hooks/useCatalogProducts";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const SALE_DURATION = 3 * 60 * 60;
const TIMER_KEY = "marchelFlashSaleEnd";
const PERIOD_KEY = "marchelFlashSalePeriod";
const SELECTION_KEY = "marchelFlashSaleSelection";
const formatRupiah = (value) => `Rp ${Number(value).toLocaleString("id-ID")}`;

function shuffleProducts(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function createSelection(catalog) {
  return shuffleProducts(catalog)
    .slice(0, Math.min(4, catalog.length))
    .map(({ id }) => ({ id }));
}

function readSaleState(catalog) {
  try {
    const endTime = Number(localStorage.getItem(TIMER_KEY));
    const period = Number(localStorage.getItem(PERIOD_KEY));
    const savedSelection = JSON.parse(localStorage.getItem(SELECTION_KEY) || "null");
    const validSelection = Array.isArray(savedSelection)
      && savedSelection.length > 0
      && savedSelection.every((entry) => catalog.some((product) => String(product.id) === String(entry.id)));

    if (endTime > Date.now() && Number.isFinite(endTime) && validSelection) {
      return { endTime, period: Number.isFinite(period) ? period : 0, selection: savedSelection.map(({ id }) => ({ id })) };
    }
  } catch (error) {
    console.error("Gagal membaca periode timer Flash Sale:", error);
  }

  return { endTime: Date.now() + SALE_DURATION * 1000, period: 0, selection: createSelection(catalog) };
}

function FlashSale() {
  const [revealRef, revealClassName] = useScrollReveal();
  const { products, loading, error } = useCatalogProducts();
  const { showToast } = useToast();
  const [sale, setSale] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [addingProduct, setAddingProduct] = useState(null);

  useEffect(() => {
    if (products.length === 0 || sale) return undefined;
    const initializeTimer = window.setTimeout(() => setSale(readSaleState(products)), 0);
    return () => window.clearTimeout(initializeTimer);
  }, [products, sale]);

  useEffect(() => {
    if (!sale) return;
    try {
      localStorage.setItem(TIMER_KEY, String(sale.endTime));
      localStorage.setItem(PERIOD_KEY, String(sale.period));
      localStorage.setItem(SELECTION_KEY, JSON.stringify(sale.selection));
    } catch (error) {
      console.error("Gagal menyimpan periode timer Flash Sale:", error);
    }
  }, [sale]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const currentTime = Date.now();
      setNow(currentTime);
      setSale((previous) => {
        if (!previous || products.length === 0 || currentTime < previous.endTime) return previous;
        const elapsedPeriods = Math.max(1, Math.floor((currentTime - previous.endTime) / (SALE_DURATION * 1000)) + 1);
        return {
          endTime: previous.endTime + elapsedPeriods * SALE_DURATION * 1000,
          period: previous.period + elapsedPeriods,
          selection: createSelection(products),
        };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [products]);

  const remaining = sale ? Math.max(0, Math.ceil((sale.endTime - now) / 1000)) : 0;
  const timerParts = [Math.floor(remaining / 3600), Math.floor((remaining % 3600) / 60), remaining % 60];
  const selectedProducts = (sale?.selection || [])
    .map(({ id }) => products.find((product) => String(product.id) === String(id)))
    .filter(Boolean);

  const handleAddToCart = (product) => {
    const stock = product.stock == null ? null : Number(product.stock);
    if (stock !== null && stock <= 0) {
      showToast("Maaf, produk ini sedang habis.", "error");
      return;
    }
    try {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      if (!Array.isArray(cart)) throw new Error("Data keranjang tidak valid.");
      const existingIndex = cart.findIndex((item) => String(item.id) === String(product.id) && !item.selectedColor && !item.selectedSize);
      if (existingIndex >= 0) {
        const currentQuantity = Number(cart[existingIndex].quantity || 1);
        if (stock !== null && currentQuantity >= stock) {
          showToast("Jumlah produk sudah mencapai batas stok.", "error");
          return;
        }
        cart[existingIndex] = { ...cart[existingIndex], quantity: currentQuantity + 1 };
      } else {
        cart.push({ ...product, quantity: 1, selectedColor: "", selectedSize: "" });
      }
      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cartUpdated"));
      setAddingProduct(product.id);
      showToast(`${product.name} berhasil ditambahkan ke keranjang!`, "success");
      window.setTimeout(() => setAddingProduct(null), 300);
    } catch (requestError) {
      console.error("Gagal menambahkan produk Flash Sale ke keranjang:", requestError);
      showToast("Gagal menambahkan produk. Silakan coba lagi.", "error");
      setAddingProduct(null);
    }
  };

  return (
    <section ref={revealRef} className={`${revealClassName} bg-editorial-paper py-16 text-forest-ink sm:py-20`} aria-labelledby="flash-sale-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-6 border-b border-editorial-rule pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-forest-ink/65">Pilihan bergilir · timer demo</p>
            <h2 id="flash-sale-title" className="font-display text-4xl font-normal tracking-tight sm:text-5xl">Flash Sale</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-forest-ink/70">Timer mengikuti periode demo yang tersimpan di browser. Harga menampilkan harga katalog; promo belum diverifikasi.</p>
          </div>
          <div className="flex items-center gap-3" aria-label="Sisa waktu timer demo">
            <Clock3 size={19} className="text-forest-ink/60" aria-hidden="true" />
            <div className="flex items-center gap-2" aria-live="off">
              {timerParts.map((value, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span key={`${index}-${value}`} className="flash-sale-digit min-w-12 border-b border-forest-ink/35 px-1 py-2 text-center font-display text-2xl tabular-nums">{String(value).padStart(2, "0")}</span>
                  {index < 2 && <span className="text-forest-ink/50">:</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {loading && <p className="col-span-full py-10 text-center text-forest-ink/65">Memuat produk...</p>}
          {!loading && error && <p className="col-span-full py-10 text-center text-red-800" role="alert">{error}</p>}
          {!loading && !error && selectedProducts.length === 0 && <p className="col-span-full py-10 text-center text-forest-ink/65">Belum ada produk tersedia.</p>}
          {!loading && !error && selectedProducts.map((product, index) => (
            <article key={product.id} style={{ "--motion-index": index }} className="motion-stagger-item group min-w-0 transition-transform duration-400 hover:-translate-y-1">
              <Link to={`/product/${product.id}`} className="mb-4 block overflow-hidden bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-ink">
                <div className="aspect-[4/3]">
                  <img src={product.image || "/images/products/placeholder.webp"} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/images/products/placeholder.webp"; }} alt={product.name} loading="lazy" className="h-full w-full object-contain p-5 transition-transform duration-400 group-hover:scale-[1.05]" />
                </div>
              </Link>
              <p className="mb-2 text-xs uppercase tracking-[0.14em] text-forest-ink/60">{product.category || "Pilihan katalog"}</p>
              <Link to={`/product/${product.id}`} className="font-display text-xl leading-snug hover:underline focus-visible:outline-2 focus-visible:outline-forest-ink">{product.name}</Link>
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="font-medium">{formatRupiah(product.price)}</p>
                <button type="button" onClick={() => handleAddToCart(product)} disabled={addingProduct === product.id || (product.stock != null && Number(product.stock) <= 0)} className="inline-flex items-center gap-2 border-b border-forest-ink/35 pb-1 text-xs font-semibold transition duration-200 hover:border-forest-ink active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-50">
                  <ShoppingCart size={14} aria-hidden="true" />{addingProduct === product.id ? "Ditambahkan" : "Tambah"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FlashSale;
