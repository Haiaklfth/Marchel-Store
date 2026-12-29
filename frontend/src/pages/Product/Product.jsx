import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getCategories } from "../../services/categoryService";
import { getProducts } from "../../services/productService";
import { getProductImage } from "../../utils/productImage";
import { useScrollReveal } from "../../hooks/useScrollReveal";

function Product() {
  const [revealRef, revealClassName] = useScrollReveal();
  const [searchParams, setSearchParams] = useSearchParams();

  // State produk dari backend
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryError, setCategoryError] = useState("");

  const searchKeyword = (searchParams.get("search") || "").trim().toLowerCase();

  const categoryFromUrl = searchParams.get("category") || "";

  const [selectedCategories, setSelectedCategories] = useState(() =>
    categoryFromUrl ? [categoryFromUrl] : [],
  );

  const [maxPrice, setMaxPrice] = useState(20000000);
  const [sortBy, setSortBy] = useState("");

  // AMBIL PRODUK DARI BACKEND
  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const result = await getProducts();

        if (!active) return;

        // Ubah harga dari PostgreSQL menjadi number
        const normalizedProducts = result.map((product) => ({
          ...product,
          price: Number(product.price),
          oldPrice: product.oldPrice == null ? null : Number(product.oldPrice),
          rating: Number(product.rating ?? 0),
          reviews: Number(product.reviews ?? 0),
          stock: Number(product.stock ?? 0),
        }));

        setProducts(normalizedProducts);
      } catch (err) {
        console.error("Gagal mengambil produk:", err);

        if (active) {
          setError(
            "Gagal memuat produk. Pastikan backend Marchel Store berjalan.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function fetchCategories() {
      try {
        const result = await getCategories();

        if (active) {
          setCategories(result);
          setCategoryError("");
        }
      } catch (requestError) {
        console.error("Gagal mengambil kategori:", requestError);

        if (active) {
          setCategoryError("Kategori belum dapat dimuat dari backend.");
        }
      }
    }

    fetchCategories();

    return () => {
      active = false;
    };
  }, []);

  // FILTER KATEGORI
  const handleCategoryChange = (category) => {
    setSelectedCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category],
    );
  };

  // SEARCH + FILTER + SORTING
  const filteredProducts = products
    .filter((product) => {
      const searchMatch =
        product.name.toLowerCase().includes(searchKeyword) ||
        (product.category || "").toLowerCase().includes(searchKeyword);

      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.some(
          (category) =>
            category === product.categoryRef?.slug ||
            category === product.categoryRef?.name ||
            category === product.category,
        );

      const priceMatch = product.price <= maxPrice;

      return searchMatch && categoryMatch && priceMatch;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") {
        return a.price - b.price;
      }

      if (sortBy === "price-high") {
        return b.price - a.price;
      }

      if (sortBy === "rating") {
        return b.rating - a.rating;
      }

      return 0;
    });

  const availableCategories =
    categories.length > 0
      ? categories
      : [
          ...new Map(
            products
              .filter((product) => product.category)
              .map((product) => [
                product.categoryRef?.slug || product.category,
                {
                  id: product.categoryRef?.id || product.category,
                  name: product.categoryRef?.name || product.category,
                  slug: product.categoryRef?.slug || product.category,
                  isActive: true,
                },
              ]),
          ).values(),
        ].sort((a, b) => a.name.localeCompare(b.name, "id"));

  // RESET FILTER
  const resetFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(20000000);
    setSortBy("");

    const updatedParams = new URLSearchParams(searchParams);
    updatedParams.delete("category");
    setSearchParams(updatedParams);
  };

  // HAPUS PENCARIAN
  const clearSearch = () => {
    const updatedParams = new URLSearchParams(searchParams);
    updatedParams.delete("search");
    setSearchParams(updatedParams);
  };

  return (
    <section ref={revealRef} className={`${revealClassName} mx-auto max-w-7xl px-6 py-10`}>
      {/* HEADER */}
      <div className="motion-stagger-item mb-8" style={{ "--motion-index": 0 }}>
        <h1 className="text-4xl font-bold text-gray-900">Semua Produk</h1>

        <p className="mt-2 text-gray-500">
          Temukan produk terbaik sesuai kebutuhan kamu.
        </p>

        {searchKeyword && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <p className="text-gray-600">Hasil pencarian untuk:</p>

            <span className="rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-600">
              {searchParams.get("search")}
            </span>

            <button
              type="button"
              onClick={clearSearch}
              className="text-sm text-red-500 hover:text-red-600"
            >
              Hapus pencarian
            </button>
          </div>
        )}

        {selectedCategories.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600">Kategori dipilih:</span>

            {selectedCategories.map((category) => (
              <span
                key={category}
                className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600"
              >
                {category}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* FILTER SIDEBAR */}
        <aside className="motion-stagger-item h-fit rounded-2xl border border-gray-200 p-6" style={{ "--motion-index": 1 }}>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Filter</h2>

            <button
              type="button"
              onClick={resetFilters}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Reset
            </button>
          </div>

          {/* KATEGORI */}
          <div className="mb-6">
            <h3 className="mb-3 font-medium">Kategori</h3>

            <div className="space-y-2 text-gray-600">
              {categoryError && (
                <p className="mb-3 text-sm text-amber-600">{categoryError}</p>
              )}

              {availableCategories.map((category) => (
                <label
                  key={category.id}
                  className="flex cursor-pointer items-center gap-2"
                >
                  <input
                    type="checkbox"
                    checked={
                      selectedCategories.includes(category.slug) ||
                      selectedCategories.includes(category.name)
                    }
                    onChange={() => handleCategoryChange(category.slug)}
                    className="accent-blue-600"
                  />

                  {category.name}
                </label>
              ))}
            </div>
          </div>

          {/* HARGA */}
          <div>
            <h3 className="mb-3 font-medium">Harga Maksimal</h3>

            <input
              type="range"
              min="0"
              max="20000000"
              step="100000"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="w-full accent-blue-600"
            />

            <p className="mt-2 text-sm text-gray-500">
              Rp {maxPrice.toLocaleString("id-ID")}
            </p>
          </div>
        </aside>

        {/* PRODUCT AREA */}
        <div className="motion-stagger-item lg:col-span-3" style={{ "--motion-index": 2 }}>
          {/* LOADING */}
          {loading ? (
            <div className="rounded-2xl border border-gray-200 py-20 text-center">
              <p className="text-gray-500">
                Memuat produk dari Marchel Store...
              </p>
            </div>
          ) : error ? (
            /* ERROR */
            <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
              <p className="font-medium text-red-600">{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
              >
                Coba Lagi
              </button>
            </div>
          ) : (
            <>
              {/* TOOLBAR */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-gray-500">
                  Menampilkan{" "}
                  <span className="font-semibold text-gray-900">
                    {filteredProducts.length}
                  </span>{" "}
                  produk
                </p>

                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Urutkan</option>
                  <option value="price-low">Harga Terendah</option>
                  <option value="price-high">Harga Tertinggi</option>
                  <option value="rating">Rating Tertinggi</option>
                </select>
              </div>

              {/* PRODUCT GRID */}
              {filteredProducts.length > 0 ? (
                <div className="motion-reveal is-revealed grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product, index) => (
                    <div
                      key={product.id}
                      style={{ "--motion-index": Math.min(index, 5) }}
                      className="motion-stagger-item group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-[transform,box-shadow] duration-400 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <Link to={`/product/${product.id}`} className="block">
                        {/* IMAGE */}
                        <div className="flex h-56 items-center justify-center bg-gray-50">
                          <img
                            src={getProductImage(product.name, product.image)}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-[1.02]"
                            onError={(event) => {
                              event.currentTarget.onerror = null;
                              event.currentTarget.src =
                                "/images/products/placeholder.webp";
                            }}
                          />
                        </div>

                        {/* PRODUCT INFO */}
                        <div className="p-4">
                          <p className="text-sm text-gray-500">
                            {product.categoryRef?.name || product.category}
                          </p>

                          <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-gray-900">
                            {product.name}
                          </h3>

                          <p className="mt-3 text-xl font-bold text-blue-600">
                            Rp {product.price.toLocaleString("id-ID")}
                          </p>

                          {product.oldPrice != null && (
                            <p className="text-sm text-gray-400 line-through">
                              Rp {product.oldPrice.toLocaleString("id-ID")}
                            </p>
                          )}

                          <div className="mt-2 flex items-center gap-2">
                            <span>⭐ {product.rating}</span>

                            <span className="text-sm text-gray-400">
                              ({product.reviews} review)
                            </span>
                          </div>

                          <p className="mt-2 text-sm text-gray-500">
                            Stok: {product.stock}
                          </p>
                        </div>
                      </Link>

                      {/* PRODUCT DETAIL BUTTON */}
                      <div className="px-4 pb-4">
                        <Link
                          to={`/product/${product.id}`}
                          className="block w-full rounded-xl bg-blue-600 py-3 text-center font-medium text-white transition hover:bg-blue-700"
                        >
                          Lihat Produk
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* EMPTY STATE */
                <div className="col-span-full rounded-2xl border border-dashed border-gray-300 px-6 py-20 text-center">
                  <div className="mb-4 text-5xl">🔎</div>

                  <h2 className="text-xl font-semibold text-gray-900">
                    Produk tidak ditemukan
                  </h2>

                  <p className="mt-2 text-gray-500">
                    {products.length === 0
                      ? "Belum ada produk di database."
                      : searchKeyword
                        ? `Tidak ada produk yang cocok dengan "${searchParams.get("search")}".`
                        : selectedCategories.length > 0
                          ? `Belum ada produk untuk kategori ${selectedCategories.join(", ")} dengan filter saat ini.`
                          : "Coba ubah filter kategori atau harga."}
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Product;
