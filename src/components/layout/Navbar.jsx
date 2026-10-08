import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
} from "lucide-react";

function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  // =========================
  // UPDATE CART COUNT
  // =========================

  const updateCartCount = () => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const totalQuantity = cart.reduce(
      (total, item) =>
        total + (Number(item.quantity) || 0),
      0
    );

    setCartCount(totalQuantity);
  };

  // =========================
  // UPDATE WISHLIST COUNT
  // =========================

  const updateWishlistCount = () => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlistCount(wishlist.length);
  };

  // =========================
  // LISTEN FOR UPDATES
  // =========================

  useEffect(() => {
    updateCartCount();
    updateWishlistCount();

    window.addEventListener(
      "cartUpdated",
      updateCartCount
    );

    window.addEventListener(
      "wishlistUpdated",
      updateWishlistCount
    );

    window.addEventListener(
      "storage",
      updateCartCount
    );

    window.addEventListener(
      "storage",
      updateWishlistCount
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        updateCartCount
      );

      window.removeEventListener(
        "wishlistUpdated",
        updateWishlistCount
      );

      window.removeEventListener(
        "storage",
        updateCartCount
      );

      window.removeEventListener(
        "storage",
        updateWishlistCount
      );
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 shadow-sm border-b bg-white">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6">

        {/* =========================
            LOGO
        ========================== */}

        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="bg-blue-600 w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            M
          </div>

          <h1 className="text-2xl font-bold">
            Marchel
            <span className="text-blue-600">
              Store
            </span>
          </h1>
        </Link>

        {/* =========================
            MENU
        ========================== */}

        <nav className="flex gap-8 font-medium">

          <Link
            to="/"
            className="hover:text-blue-600 duration-300"
          >
            Home
          </Link>

          <Link
            to="/product"
            className="hover:text-blue-600 duration-300"
          >
            Products
          </Link>

          <Link
            to="/"
            className="hover:text-blue-600 duration-300"
          >
            Categories
          </Link>

        </nav>

        {/* =========================
            SEARCH
        ========================== */}

        <div className="relative w-[420px]">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Cari produk..."
            className="w-full rounded-full border border-gray-300 pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {/* =========================
            ICONS
        ========================== */}

        <div className="flex items-center gap-6">

          {/* Wishlist */}

          <Link
            to="/wishlist"
            className="relative"
          >
            <Heart
              className="cursor-pointer hover:text-blue-600 transition"
            />

            {wishlistCount > 0 && (
              <span className="absolute -top-3 -right-3 min-w-[20px] h-5 px-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {wishlistCount > 99
                  ? "99+"
                  : wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}

          <Link
            to="/cart"
            className="relative"
          >
            <ShoppingCart
              className="cursor-pointer hover:text-blue-600 transition"
            />

            {cartCount > 0 && (
              <span className="absolute -top-3 -right-3 min-w-[20px] h-5 px-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {cartCount > 99
                  ? "99+"
                  : cartCount}
              </span>
            )}
          </Link>

          {/* Profile */}

          <Link to="/profile">
            <User
              className="cursor-pointer hover:text-blue-600 transition"
            />
          </Link>

        </div>

      </div>
    </header>
  );
}

export default Navbar;