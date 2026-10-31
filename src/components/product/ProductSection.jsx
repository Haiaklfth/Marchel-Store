import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";
import { useCatalogProducts } from "../../hooks/useCatalogProducts";

function ProductSection() {
  const { products, loading, error } = useCatalogProducts();
  const featuredProducts = products.slice(0, 8);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="mb-2 font-medium text-blue-600">Pilihan Terbaik</p>
          <h2 className="text-3xl font-bold text-slate-900">
            Produk Unggulan
          </h2>
          <p className="mt-2 text-slate-500">
            Produk pilihan dengan harga terbaik untuk kamu.
          </p>
        </div>

        <Link
          to="/product"
          className="font-medium text-blue-600 hover:text-blue-700"
        >
          Lihat Semua →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
          featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </section>
  );
}

export default ProductSection;
