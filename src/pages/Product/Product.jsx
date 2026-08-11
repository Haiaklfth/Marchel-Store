import { useState } from "react";
import products from "../../data/products";
import { Link } from "react-router-dom";
function Product() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(20000000);
  const [sortBy, setSortBy] = useState("");

  // =========================
  // FILTER KATEGORI
  // =========================
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category],
    );
  };

  // =========================
  // FILTER + SORTING
  // =========================
  const filteredProducts = products
    .filter((product) => {
      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

      const priceMatch = product.price <= maxPrice;

      return categoryMatch && priceMatch;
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

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      {/* =========================
          HEADER
      ========================= */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Semua Produk</h1>

        <p className="text-gray-500 mt-2">
          Temukan produk terbaik sesuai kebutuhan kamu.
        </p>
      </div>

      {/* =========================
          CONTENT
      ========================= */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* =========================
            FILTER SIDEBAR
        ========================= */}
        <aside className="border rounded-2xl p-6 h-fit">
          <h2 className="text-lg font-semibold mb-5">Filter</h2>

          {/* KATEGORI */}
          <div className="mb-6">
            <h3 className="font-medium mb-3">Kategori</h3>

            <div className="space-y-2 text-gray-600">
              {/* Elektronik */}
              <label className="flex gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Elektronik")}
                  onChange={() => handleCategoryChange("Elektronik")}
                />
                Elektronik
              </label>

              {/* Fashion */}
              <label className="flex gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Fashion")}
                  onChange={() => handleCategoryChange("Fashion")}
                />
                Fashion
              </label>

              {/* Gaming */}
              <label className="flex gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Gaming")}
                  onChange={() => handleCategoryChange("Gaming")}
                />
                Gaming
              </label>

              {/* Sepatu */}
              <label className="flex gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Sepatu")}
                  onChange={() => handleCategoryChange("Sepatu")}
                />
                Sepatu
              </label>

              {/* Smartphone */}
              <label className="flex gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Smartphone")}
                  onChange={() => handleCategoryChange("Smartphone")}
                />
                Smartphone
              </label>

              {/* Laptop */}
              <label className="flex gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Laptop")}
                  onChange={() => handleCategoryChange("Laptop")}
                />
                Laptop
              </label>

              {/* Aksesoris */}
              <label className="flex gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Aksesoris")}
                  onChange={() => handleCategoryChange("Aksesoris")}
                />
                Aksesoris
              </label>
            </div>
          </div>

          {/* =========================
              HARGA
          ========================= */}
          <div>
            <h3 className="font-medium mb-3">Harga</h3>

            <input
              type="range"
              min="0"
              max="20000000"
              step="100000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full"
            />

            <p className="text-sm text-gray-500 mt-2">
              Maksimal Rp {maxPrice.toLocaleString("id-ID")}
            </p>
          </div>
        </aside>

        {/* =========================
            PRODUCT AREA
        ========================= */}
        <div className="lg:col-span-3">
          {/* TOOLBAR */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-500">
              Menampilkan{" "}
              <span className="font-medium text-gray-700">
                {filteredProducts.length}
              </span>{" "}
              produk
            </p>

            {/* SORTING */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-lg px-4 py-2 bg-white"
            >
              <option value="">Urutkan</option>

              <option value="price-low">Harga Terendah</option>

              <option value="price-high">Harga Tertinggi</option>

              <option value="rating">Rating Tertinggi</option>
            </select>
          </div>

          {/* =========================
              PRODUCT GRID
          ========================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition block"
                >
                  {/* IMAGE */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover"
                  />

                  {/* PRODUCT INFO */}
                  <div className="p-4">
                    {/* CATEGORY */}
                    <p className="text-sm text-gray-500">{product.category}</p>

                    {/* NAME */}
                    <h3 className="font-semibold text-lg mt-1">
                      {product.name}
                    </h3>

                    {/* PRICE */}
                    <p className="text-blue-600 font-bold text-xl mt-3">
                      Rp {product.price.toLocaleString("id-ID")}
                    </p>

                    {/* OLD PRICE */}
                    <p className="text-gray-400 line-through text-sm">
                      Rp {product.oldPrice.toLocaleString("id-ID")}
                    </p>

                    {/* RATING */}
                    <div className="flex items-center gap-2 mt-2">
                      <span>⭐ {product.rating}</span>

                      <span className="text-gray-400">
                        ({product.reviews} review)
                      </span>
                    </div>

                    {/* BUTTON */}
                    <button className="w-full mt-4 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
                      Tambah ke Keranjang
                    </button>
                  </div>
                </Link>
              ))
            ) : (
              /* =========================
                 NO PRODUCT
              ========================= */
              <div className="col-span-full text-center py-20">
                <p className="text-gray-500 text-lg">Produk tidak ditemukan.</p>

                <p className="text-gray-400 text-sm mt-2">
                  Coba ubah filter kategori atau harga.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Product;
