import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Search,
  Heart,
  LogOut,
  ShoppingCart,
  User,
} from "lucide-react";
import { useAuth } from "../../contexts/authContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // =========================
  // CART COUNTER
  // =========================

  const updateCartCount = () => {
    try {
      const cart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      const totalQuantity = cart.reduce(
        (total, item) =>
          total + (Number(item.quantity) || 0),
        0
      );

      setCartCount(totalQuantity);
    } catch {
      setCartCount(0);
    }
  };

  // =========================
  // WISHLIST COUNTER
  // =========================

  const updateWishlistCount = () => {
    try {
      const wishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      setWishlistCount(wishlist.length);
    } catch {
      setWishlistCount(0);
    }
  };

  // =========================
  // LISTEN FOR UPDATES
  // =========================

  useEffect(() => {
    updateCartCount();
    updateWishlistCount();

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener(
      "wishlistUpdated",
      updateWishlistCount
    );

    window.addEventListener("storage", updateCartCount);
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

  // =========================
  // SYNC SEARCH WITH URL
  // =========================

  useEffect(() => {
    if (location.pathname === "/product") {
      const params = new URLSearchParams(location.search);
      setSearchTerm(params.get("search") || "");
    } else {
      setSearchTerm("");
    }
  }, [location.pathname, location.search]);

  // =========================
  // HANDLE SEARCH
  // =========================

  const handleSearch = (event) => {
    event.preventDefault();

    const keyword = searchTerm.trim();

    if (!keyword) {
      navigate("/product");
      return;
    }

    navigate(
      `/product?search=${encodeURIComponent(keyword)}`
    );
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Gagal melakukan logout:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-6 px-6">

        {/* LOGO */}

        <Link to="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
            M
          </div>

          <h1 className="text-2xl font-bold">
            Marchel
            <span className="text-blue-600">Store</span>
          </h1>
        </Link>

        {/* MENU */}

        <nav className="hidden items-center gap-6 font-medium lg:flex">
          <Link
            to="/"
            className="transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            to="/product"
            className="transition hover:text-blue-600"
          >
            Products
          </Link>

          <Link
            to="/product"
            className="transition hover:text-blue-600"
          >
            Categories
          </Link>
        </nav>

        {/* SEARCH */}

        <form
          onSubmit={handleSearch}
          className="relative hidden w-full max-w-md md:block"
          role="search"
        >
          <input
            type="search"
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
            placeholder="Cari produk..."
            aria-label="Cari produk"
            className="w-full rounded-full border border-gray-300 py-3 pl-5 pr-12 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <button
            type="submit"
            aria-label="Cari"
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
          >
            <Search size={18} />
          </button>
        </form>

        {/* ICONS */}

        <div className="flex shrink-0 items-center gap-5">

          {/* WISHLIST */}

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative"
          >
            <Heart className="transition hover:text-blue-600" />

            {wishlistCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
          </Link>

          {/* CART */}

          <Link
            to="/cart"
            aria-label="Keranjang"
            className="relative"
          >
            <ShoppingCart className="transition hover:text-blue-600" />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* PROFILE */}

          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                aria-label={`Profile ${user?.name || ""}`}
                title={user?.name || "Profile"}
              >
                <User className="transition hover:text-blue-600" />
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                aria-label="Logout"
                title="Logout"
                className="text-gray-700 transition hover:text-red-600 disabled:opacity-50"
              >
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              aria-label="Login"
              className="text-sm font-semibold text-blue-600 transition hover:text-blue-700"
            >
              Masuk
            </Link>
          )}
        </div>
      </div>

      {/* MOBILE SEARCH */}

      <form
        onSubmit={handleSearch}
        className="px-6 pb-4 md:hidden"
        role="search"
      >
        <div className="relative">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
            placeholder="Cari produk..."
            aria-label="Cari produk"
            className="w-full rounded-full border border-gray-300 py-2.5 pl-4 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <button
            type="submit"
            aria-label="Cari"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-gray-500 hover:text-blue-600"
          >
            <Search size={18} />
          </button>
        </div>
      </form>
    </header>
  );
}

export default Navbar;