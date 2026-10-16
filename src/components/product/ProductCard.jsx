import { useState } from "react";
import { Heart, Star, ShoppingCart } from "lucide-react";

function ProductCard({ product }) {
  // =========================
  // WISHLIST STATE
  // =========================

  const [isWishlisted, setIsWishlisted] = useState(() => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    return wishlist.some(
      (item) => item.id === product.id
    );
  });

  // =========================
  // TOGGLE WISHLIST
  // =========================

  const toggleWishlist = () => {
    const existingWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const isAlreadyWishlist = existingWishlist.some(
      (item) => item.id === product.id
    );

    let updatedWishlist;

    if (isAlreadyWishlist) {
      // Hapus dari wishlist
      updatedWishlist = existingWishlist.filter(
        (item) => item.id !== product.id
      );

      setIsWishlisted(false);
    } else {
      // Tambahkan ke wishlist
      const wishlistItem = {
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        oldPrice: product.oldPrice,
        discount: product.discount,
        rating: product.rating,
        reviews: product.reviews,
        image: product.image,
      };

      updatedWishlist = [
        ...existingWishlist,
        wishlistItem,
      ];

      setIsWishlisted(true);
    }

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

    // Beritahu component lain bahwa wishlist berubah
    window.dispatchEvent(
      new Event("wishlistUpdated")
    );
  };

  // =========================
  // ADD TO CART
  // =========================

  const addToCart = () => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const selectedColor =
      product.colors?.[0] || "";

    const selectedSize =
      product.sizes?.[0] || "";

    const existingItemIndex =
      existingCart.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );

    let updatedCart;

    if (existingItemIndex !== -1) {
      // Kalau produk + variant sudah ada
      updatedCart = [...existingCart];

      const newQuantity =
        updatedCart[existingItemIndex].quantity + 1;

      updatedCart[existingItemIndex].quantity =
        Math.min(
          newQuantity,
          product.stock
        );
    } else {
      // Produk baru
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

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    // Update counter Navbar
    window.dispatchEvent(
      new Event("cartUpdated")
    );

    alert(
      `${product.name} berhasil ditambahkan ke keranjang!`
    );
  };

  // =========================
  // RENDER
  // =========================

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      {/* =========================
          PRODUCT IMAGE
      ========================== */}

      <div className="relative flex h-56 items-center justify-center bg-slate-50">

        {/* Discount */}

        {product.discount && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            -{product.discount}%
          </span>
        )}

        {/* Wishlist */}

        <button
          onClick={toggleWishlist}
          aria-label={
            isWishlisted
              ? "Hapus dari wishlist"
              : "Tambah ke wishlist"
          }
          className={`absolute right-3 top-3 z-10 rounded-full bg-white p-2 shadow-sm transition ${
            isWishlisted
              ? "text-red-500"
              : "text-slate-900 hover:text-red-500"
          }`}
        >
          <Heart
            size={18}
            fill={
              isWishlisted
                ? "currentColor"
                : "none"
            }
          />
        </button>

        {/* Image */}

        <img
          src={product.image}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/images/products/placeholder.webp";
          }}
          alt={product.name}
          className="h-full w-full object-contain p-6 transition duration-300 group-hover:scale-105"
        />

      </div>

      {/* =========================
          PRODUCT INFO
      ========================== */}

      <div className="p-5">

        {/* Product Name */}

        <h3 className="mb-2 line-clamp-2 text-base font-semibold text-slate-900">
          {product.name}
        </h3>

        {/* =========================
            RATING
        ========================== */}

        <div className="mb-3 flex items-center gap-1 text-sm">

          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="font-medium">
            {product.rating}
          </span>

          <span className="text-slate-400">
            ({product.reviews} review)
          </span>

        </div>

        {/* =========================
            PRICE
        ========================== */}

        <div className="mb-4">

          <p className="text-lg font-bold text-blue-600">
            Rp {product.price.toLocaleString("id-ID")}
          </p>

          {product.oldPrice && (
            <p className="text-sm text-slate-400 line-through">
              Rp {product.oldPrice.toLocaleString("id-ID")}
            </p>
          )}

        </div>

        {/* =========================
            ADD TO CART
        ========================== */}

        <button
          onClick={addToCart}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          <ShoppingCart size={18} />

          Tambah ke Keranjang
        </button>

      </div>

    </div>
  );
}

export default ProductCard;