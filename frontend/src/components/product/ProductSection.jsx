import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";
import { useCatalogProducts } from "../../hooks/useCatalogProducts";
import { useScrollReveal } from "../../hooks/useScrollReveal";

function getDesktopPlacement(index, total) {
  if (index === 0) return { column: 1, row: 1, span: 2 };

  const supportingIndex = index - 1;
  if (supportingIndex < 2) {
    return { column: supportingIndex + 3, row: 1, span: 1 };
  }

  const trailingCount = total - 3;
  const trailingIndex = supportingIndex - 2;
  if (trailingCount <= 4) {
    return { column: trailingIndex + 1, row: 2, span: 1 };
  }

  const firstTrailingRowCount = Math.ceil(trailingCount / 2);
  if (trailingIndex < firstTrailingRowCount) {
    return { column: trailingIndex + 1, row: 2, span: 1 };
  }

  const finalRowCount = trailingCount - firstTrailingRowCount;
  const centeredOffset = Math.floor((4 - finalRowCount) / 2);
  return {
    column: trailingIndex - firstTrailingRowCount + 1 + centeredOffset,
    row: 3,
    span: 1,
  };
}

function ProductSection() {
  const [revealRef, revealClassName] = useScrollReveal();
  const { products, loading, error } = useCatalogProducts();
  const featuredProducts = products.slice(0, 8);

  return (
    <section ref={revealRef} className={`${revealClassName} mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24`}>
      <div className="mb-10 flex flex-col gap-4 border-b border-midnight-border pb-7 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">Dikurasi dari katalog</p>
          <h2 className="font-display text-3xl font-normal tracking-tight text-text-primary sm:text-4xl">
            Produk Unggulan
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-text-secondary">
            Pilihan produk dari katalog Marchel Store.
          </p>
        </div>

        <Link
          to="/product"
          className="shrink-0 border-b border-accent-primary/60 pb-1 text-sm font-medium text-text-primary transition hover:border-accent-primary hover:text-accent-hover"
        >
          Lihat Semua →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {loading && (
          <p className="col-span-full text-center text-slate-500">
            Memuat produk...
          </p>
        )}

        {!loading && error && (
          <p className="col-span-full text-center text-red-500">{error}</p>
        )}

        {!loading && !error && featuredProducts.length === 0 && (
          <p className="col-span-full text-center text-slate-500">
            Belum ada produk tersedia.
          </p>
        )}

        {!loading &&
          !error &&
          featuredProducts.map((product, index) => {
            const placement = getDesktopPlacement(index, featuredProducts.length);

            return (
            <div
              key={product.id}
              className="featured-grid-item motion-stagger-item self-start min-w-0"
              style={{
                "--desktop-column": placement.column,
                "--desktop-row": placement.row,
                "--desktop-span": placement.span,
                "--motion-index": index,
              }}
            >
              <ProductCard product={product} featured={index === 0} />
            </div>
            );
          })}
      </div>
    </section>
  );
}

export default ProductSection;
