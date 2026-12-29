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
  Menu,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useAuth } from "../../contexts/authContext";
import BrandLogo from "../brand/BrandLogo";

const readCartCount = () => {
  try {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    return cart.reduce((total, item) => total + (Number(item.quantity) || 0), 0);
  } catch {
    return 0;
  }
};

const readWishlistCount = () => {
  try {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    return wishlist.length;
  } catch {
    return 0;
  }
};

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [cartCount, setCartCount] = useState(readCartCount);
  const [wishlistCount, setWishlistCount] = useState(readWishlistCount);
  const [searchTerm, setSearchTerm] = useState(() => {
    if (location.pathname !== "/product") return "";
    return new URLSearchParams(location.search).get("search") || "";
  });
  const [searchLocationKey, setSearchLocationKey] = useState(location.key);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== "undefined" && window.scrollY > 12,
  );

  if (searchLocationKey !== location.key) {
    setSearchLocationKey(location.key);
    setSearchTerm(
      location.pathname === "/product"
        ? new URLSearchParams(location.search).get("search") || ""
        : "",
    );
  }
  const isProductRoute = location.pathname === "/product";
  const hasCategoryFilter = new URLSearchParams(location.search).has("category");

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 12);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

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
  // HANDLE SEARCH
  // =========================

  const handleSearch = (event) => {
    event.preventDefault();
    closeMobileMenu();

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

  const navLinkClass = (active) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
      active
        ? "text-accent-primary"
        : "text-text-secondary hover:bg-card-surface hover:text-text-primary"
    }`;

  const iconLinkClass =
    "relative inline-flex size-9 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-card-surface hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:size-10";

  return (
    <header className={`sticky top-0 z-50 border-b border-white/10 text-text-primary backdrop-blur-md transition-[background-color,box-shadow] duration-300 ease-out ${isScrolled ? "bg-midnight-forest/95 shadow-panel" : "bg-elevated-panel/90"}`}>
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:min-h-20 lg:gap-5 lg:px-8">
        <Link
          to="/"
          aria-label="Marchel Store, Home"
          className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
        >
          <BrandLogo size="sm" />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          <Link to="/" aria-current={location.pathname === "/" ? "page" : undefined} className={navLinkClass(location.pathname === "/")}>
            Home
          </Link>
          <Link to="/product" aria-current={isProductRoute && !hasCategoryFilter ? "page" : undefined} className={navLinkClass(isProductRoute && !hasCategoryFilter)}>
            Products
          </Link>
          <Link to="/product" aria-current={isProductRoute && hasCategoryFilter ? "page" : undefined} className={navLinkClass(isProductRoute && hasCategoryFilter)}>
            Categories
          </Link>
        </nav>

        <form
          onSubmit={handleSearch}
          className="relative hidden min-w-0 max-w-sm flex-1 lg:block"
          role="search"
          aria-label="Pencarian utama"
        >
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Cari produk..."
            aria-label="Cari produk"
            className="h-11 w-full rounded-full border border-midnight-border bg-card-surface py-2.5 pl-4 pr-12 text-sm text-text-primary placeholder:text-text-secondary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
          <button
            type="submit"
            aria-label="Cari"
            className="absolute right-1.5 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-elevated-panel hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
          >
            <Search size={17} aria-hidden="true" />
          </button>
        </form>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <Link to="/wishlist" onClick={closeMobileMenu} aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} item` : ""}`} className={iconLinkClass}>
            <Heart size={19} aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 -translate-y-1/4 translate-x-1/4 items-center justify-center rounded-full bg-accent-primary px-1 text-[10px] font-bold leading-none text-midnight-forest">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
          </Link>

          <Link to="/cart" onClick={closeMobileMenu} aria-label={`Keranjang${cartCount ? `, ${cartCount} item` : ""}`} className={iconLinkClass}>
            <ShoppingCart size={19} aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 -translate-y-1/4 translate-x-1/4 items-center justify-center rounded-full bg-accent-primary px-1 text-[10px] font-bold leading-none text-midnight-forest">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                aria-label={`Profile ${user?.name || ""}`}
                title={user?.name || "Profile"}
                onClick={closeMobileMenu}
                className={`${iconLinkClass} hidden lg:inline-flex`}
              >
                <User size={19} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                aria-label="Logout"
                title="Logout"
                className={`${iconLinkClass} hidden disabled:cursor-not-allowed disabled:opacity-50 lg:inline-flex`}
              >
                <LogOut size={19} aria-hidden="true" />
              </button>
              <Link to="/profile" onClick={closeMobileMenu} aria-label={`Profile ${user?.name || ""}`} title={user?.name || "Profile"} className={`${iconLinkClass} lg:hidden`}>
                <User size={19} aria-hidden="true" />
              </Link>
            </>
          ) : (
            <Link
              to="/login"
              onClick={closeMobileMenu}
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-accent-primary transition-colors hover:bg-card-surface hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:inline-flex"
            >
              Masuk
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex size-9 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-card-surface hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:size-10 lg:hidden"
          >
            {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:hidden">
        <form
          onSubmit={handleSearch}
          className="relative"
          role="search"
          aria-label="Pencarian mobile dan tablet"
        >
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Cari produk..."
            aria-label="Cari produk"
            className="h-10 w-full rounded-full border border-midnight-border bg-card-surface py-2 pl-4 pr-11 text-sm text-text-primary placeholder:text-text-secondary focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
          <button
            type="submit"
            aria-label="Cari"
            className="absolute right-1.5 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-elevated-panel hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
          >
            <Search size={17} aria-hidden="true" />
          </button>
        </form>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Navigasi mobile"
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`mobile-nav-reveal bg-elevated-panel px-4 sm:px-6 lg:hidden ${isMobileMenuOpen ? "is-open border-t border-midnight-border py-3" : ""}`}
      >
        <div className="mx-auto grid max-w-7xl gap-1">
          <Link to="/" onClick={closeMobileMenu} aria-current={location.pathname === "/" ? "page" : undefined} className={navLinkClass(location.pathname === "/")}>
            Home
          </Link>
          <Link to="/product" onClick={closeMobileMenu} aria-current={isProductRoute && !hasCategoryFilter ? "page" : undefined} className={navLinkClass(isProductRoute && !hasCategoryFilter)}>
            Products
          </Link>
          <Link to="/product" onClick={closeMobileMenu} aria-current={isProductRoute && hasCategoryFilter ? "page" : undefined} className={navLinkClass(isProductRoute && hasCategoryFilter)}>
            Categories
          </Link>
          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                handleLogout();
              }}
              disabled={isLoggingOut}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-text-secondary transition-colors hover:bg-card-surface hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary disabled:opacity-50"
            >
              {isLoggingOut ? "Keluar..." : "Logout"}
            </button>
          ) : (
            <Link
              to="/login"
              onClick={closeMobileMenu}
              className="rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-card-surface hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
            >
              Masuk
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
