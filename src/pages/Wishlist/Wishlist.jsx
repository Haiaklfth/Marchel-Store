import { getProductImage } from "../../utils/productImage";
import { useEffect, useState } from "react";
import { ShoppingCart, Heart } from "lucide-react";

function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);

  // =========================
  // LOAD WISHLIST
  // =========================

  useEffect(() => {
    const savedWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlistItems(savedWishlist);
  }, []);

  // =========================
  // REMOVE WISHLIST
  // =========================

  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlistItems.filter(
      (item) => item.id !== id
    );

    setWishlistItems(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

    window.dispatchEvent(
      new Event("wishlistUpdated")
    );
  };

  // =========================
  // ADD TO CART
  // =========================

  const addToCart = (product) => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    // Ambil variant pertama
    const selectedColor =
      product.colors?.[0] || "";

    const selectedSize =
      product.sizes?.[0] || "";

    // Cek apakah produk + variant sudah ada
    const existingItemIndex =
      existingCart.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );

    let updatedCart;

    if (existingItemIndex !== -1) {
      // Produk sudah ada → tambah quantity

      updatedCart = [...existingCart];

      const newQuantity =
        updatedCart[existingItemIndex].quantity + 1;

      updatedCart[existingItemIndex].quantity =
        Math.min(
          newQuantity,
          product.stock || newQuantity
        );
    } else {
      // Produk belum ada → tambahkan

      const newItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        selectedColor,
        selectedSize,
        quantity: 1,
      };

      updatedCart = [
        ...existingCart,
        newItem,
      ];
    }

    // Simpan cart
    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    // Update Navbar Cart Counter
    window.dispatchEvent(
      new Event("cartUpdated")
    );

    alert(
      `${product.name} berhasil ditambahkan ke keranjang!`
    );
  };

  // =========================
  // EMPTY WISHLIST
  // =========================

  if (wishlistItems.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center">

          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center">
              <Heart
                size={40}
                className="text-red-500"
              />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Wishlist Kamu Masih Kosong
          </h1>

          <p className="text-gray-500 mt-3">
            Simpan produk yang kamu suka ke wishlist.
          </p>

        </div>

      </section>
    );
  }

  // =========================
  // WISHLIST
  // =========================

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      {/* =========================
          TITLE
      ========================== */}

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-900">
          Wishlist
        </h1>

        <p className="text-gray-500 mt-2">
          {wishlistItems.length} produk tersimpan
        </p>

      </div>

      {/* =========================
          PRODUCT GRID
      ========================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {wishlistItems.map((item) => (

          <div
            key={item.id}
            className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition"
          >

            {/* =========================
                IMAGE
            ========================== */}

            <div className="h-56 bg-gray-50 flex items-center justify-center">

              <img
                src={getProductImage(item.name, item.image)}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = "/images/products/placeholder.webp";
                    }}
                alt={item.name}
                className="w-full h-full object-contain p-6"
              />

            </div>

            {/* =========================
                INFO
            ========================== */}

            <div className="p-5">

              <p className="text-sm text-blue-600 mb-2">
                {item.category}
              </p>

              <h2 className="font-semibold text-lg text-gray-900 line-clamp-2">
                {item.name}
              </h2>

              <p className="text-xl font-bold text-blue-600 mt-3">
                Rp {item.price.toLocaleString("id-ID")}
              </p>

              {/* =========================
                  ADD TO CART
              ========================== */}

              <button
                onClick={() =>
                  addToCart(item)
                }
                className="w-full mt-5 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition"
              >
                <ShoppingCart size={18} />

                Tambah ke Keranjang
              </button>

              {/* =========================
                  REMOVE
              ========================== */}

              <button
                onClick={() =>
                  removeFromWishlist(item.id)
                }
                className="w-full mt-3 border border-red-200 text-red-500 py-3 rounded-xl font-medium hover:bg-red-50 transition"
              >
                Hapus dari Wishlist
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Wishlist;