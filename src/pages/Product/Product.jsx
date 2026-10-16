
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import products from "../../data/products";

function Product() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchKeyword = (
    searchParams.get("search") || ""
  ).trim().toLowerCase();

  const categoryFromUrl = searchParams.get("category") || "";

  const [selectedCategories, setSelectedCategories] = useState(() =>
    categoryFromUrl ? [categoryFromUrl] : []
  );

  const [maxPrice, setMaxPrice] = useState(20000000);
  const [sortBy, setSortBy] = useState("");

  // FILTER KATEGORI
  const handleCategoryChange = (category) => {
    setSelectedCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category]
    );
  };

  // SEARCH + FILTER + SORTING
  const filteredProducts = products
    .filter((product) => {
      const searchMatch =
        product.name.toLowerCase().includes(searchKeyword) ||
        product.category.toLowerCase().includes(searchKeyword);

      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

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

  // RESET FILTER
  const resetFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(20000000);
    setSortBy("");

    // Hapus kategori dari URL, tetapi pertahankan pencarian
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

  const categories = [
    "Elektronik",
    "Fashion",
    "Gaming",
    "Sepatu",
    "Smartphone",
    "Laptop",
    "Aksesoris",
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">
          Semua Produk
        </h1>

        <p className="mt-2 text-gray-500">
          Temukan produk terbaik sesuai kebutuhan kamu.
        </p>

        {searchKeyword && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <p className="text-gray-600">
              Hasil pencarian untuk:
            </p>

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
            <span className="text-sm text-gray-600">
              Kategori dipilih:
            </span>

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
        <aside className="h-fit rounded-2xl border border-gray-200 p-6">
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
              {categories.map((category) => (
                <label
                  key={category}
                  className="flex cursor-pointer items-center gap-2"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                    className="accent-blue-600"
                  />

                  {category}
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
              onChange={(event) =>
                setMaxPrice(Number(event.target.value))
              }
              className="w-full accent-blue-600"
            />

            <p className="mt-2 text-sm text-gray-500">
              Rp {maxPrice.toLocaleString("id-ID")}
            </p>
          </div>
        </aside>

        {/* PRODUCT AREA */}
        <div className="lg:col-span-3">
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
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:shadow-lg"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="block"
                  >
                    {/* IMAGE */}
                    <div className="flex h-56 items-center justify-center bg-gray-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain p-6"
                      />
                    </div>

                    {/* PRODUCT INFO */}
                    <div className="p-4">
                      <p className="text-sm text-gray-500">
                        {product.category}
                      </p>

                      <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-gray-900">
                        {product.name}
                      </h3>

                      <p className="mt-3 text-xl font-bold text-blue-600">
                        Rp {product.price.toLocaleString("id-ID")}
                      </p>

                      {product.oldPrice && (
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
                {searchKeyword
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
        </div>
      </div>
    </section>
  );
}

export default Product;
