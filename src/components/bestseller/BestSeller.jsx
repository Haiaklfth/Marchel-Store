import { ShoppingCart, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "../../contexts/useToast";
import { useCatalogProducts } from "../../hooks/useCatalogProducts";
import { useScrollReveal } from "../../hooks/useScrollReveal";

function BestSeller() {
  const [revealRef, revealClassName] = useScrollReveal();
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
    <section ref={revealRef} className={`${revealClassName} bg-secondary-background py-16 sm:py-20`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-midnight-border pb-7 sm:mb-12 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-text-secondary">
            <TrendingUp size={16} aria-hidden="true" />
            <p className="text-xs font-medium uppercase tracking-[0.2em]">Paling banyak diminati*</p>
          </div>
          <h2 className="font-display text-3xl font-normal tracking-tight text-text-primary sm:text-4xl">
            Produk Terlaris
          </h2>
          <p className="mt-3 text-sm text-text-secondary">
            *Urutan berdasarkan rating dan jumlah ulasan katalog, bukan volume penjualan.
          </p>
        </div>

        <Link
          to="/product"
          className="shrink-0 border-b border-accent-primary/60 pb-1 text-sm font-medium text-text-primary transition hover:border-accent-primary hover:text-accent-hover"
        >
          Lihat Semua →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-5">
        {loading && (
          <p className="col-span-full py-8 text-center text-text-secondary">
            Memuat produk...
          </p>
        )}

        {!loading && error && (
          <p className="col-span-full py-8 text-center text-red-300" role="alert">{error}</p>
        )}

        {!loading && !error && bestSellerProducts.length === 0 && (
          <p className="col-span-full py-8 text-center text-text-secondary">
            Belum ada produk tersedia.
          </p>
        )}

        {!loading &&
          !error &&
          bestSellerProducts.map((product, index) => (
            <div
              key={product.id}
              style={{ "--motion-index": index }}
              className="motion-stagger-item group min-w-0 overflow-hidden border border-midnight-border/75 bg-card-surface transition-[transform,border-color,box-shadow] duration-400 hover:-translate-y-1 hover:border-accent-primary/45 hover:shadow-panel"
            >
              <Link
                to={`/product/${product.id}`}
                className="relative flex aspect-[4/3] items-center justify-center bg-editorial-paper"
              >
                <div className="absolute left-3 top-3 z-10 flex h-8 min-w-8 items-center justify-center border border-forest-ink/15 bg-editorial-paper/90 px-2 font-display text-sm text-forest-ink">
                  #{index + 1}
                </div>
                <img
                  src={product.image || "/images/products/placeholder.webp"}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = "/images/products/placeholder.webp";
                  }}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-contain p-5 transition-transform duration-400 group-hover:scale-[1.05]"
                />
              </Link>

              <div className="p-4 sm:p-5">
                <Link
                  to={`/product/${product.id}`}
                  className="mb-3 block min-h-12 font-display text-lg leading-snug text-text-primary hover:text-accent-hover"
                >
                  {product.name}
                </Link>

                <div className="mb-3 flex flex-wrap items-center gap-1 text-sm">
                  <Star size={15} className="fill-amber-400 text-amber-400" />
                  <span className="font-medium text-text-primary">{product.rating}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-sm text-text-secondary">
                    {product.reviews.toLocaleString("id-ID")} review
                  </span>
                </div>

                <p className="mb-4 text-lg font-medium text-text-primary">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>

                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                  className="flex w-full items-center justify-center gap-2 border border-midnight-border px-3 py-3 text-sm font-medium text-text-primary transition-colors hover:border-accent-primary hover:bg-elevated-panel focus-visible:outline-2 focus-visible:outline-accent-primary"
                >
                  <ShoppingCart size={18} />
                  Keranjang
                </button>
              </div>
            </div>
          ))}
      </div>
      </div>
    </section>
  );
}

export default BestSeller;
