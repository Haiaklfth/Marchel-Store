import { useState } from "react";
import { Heart, Star, ShoppingCart } from "lucide-react";
import { useToast } from "../../contexts/useToast";
import { getProductImage } from "../../utils/productImage";

function ProductCard({ product, featured = false }) {
  const { showToast } = useToast();
  // =========================
  // WISHLIST STATE
  // =========================

  const [isWishlisted, setIsWishlisted] = useState(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    return wishlist.some((item) => item.id === product.id);
  });

  // =========================
  // TOGGLE WISHLIST
  // =========================

  const toggleWishlist = () => {
    const existingWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const isAlreadyWishlist = existingWishlist.some(
      (item) => item.id === product.id,
    );

    let updatedWishlist;

    if (isAlreadyWishlist) {
      // Hapus dari wishlist
      updatedWishlist = existingWishlist.filter(
        (item) => item.id !== product.id,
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

      updatedWishlist = [...existingWishlist, wishlistItem];

      setIsWishlisted(true);
    }

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

    // Beritahu component lain bahwa wishlist berubah
    window.dispatchEvent(new Event("wishlistUpdated"));

    if (isAlreadyWishlist) {
      showToast(`${product.name} dihapus dari wishlist.`, "success");
    } else {
      showToast(`${product.name} berhasil ditambahkan ke wishlist!`, "success");
    }
  };

  // =========================
  // ADD TO CART
  // =========================

  const addToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const selectedColor = product.colors?.[0] || "";

    const selectedSize = product.sizes?.[0] || "";

    const existingItemIndex = existingCart.findIndex(
      (item) =>
        item.id === product.id &&
        item.selectedColor === selectedColor &&
        item.selectedSize === selectedSize,
    );

    let updatedCart;

    if (existingItemIndex !== -1) {
      // Kalau produk + variant sudah ada
      updatedCart = [...existingCart];

      const newQuantity = updatedCart[existingItemIndex].quantity + 1;

      updatedCart[existingItemIndex].quantity = Math.min(
        newQuantity,
        product.stock,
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

      updatedCart = [...existingCart, newItem];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // Update counter Navbar
    window.dispatchEvent(new Event("cartUpdated"));

    showToast(`${product.name} berhasil ditambahkan ke keranjang!`, "success");
  };

  // =========================
  // RENDER
  // =========================

  return (
    <div className="group flex min-w-0 flex-col overflow-hidden border border-midnight-border/75 bg-card-surface transition-[transform,border-color,box-shadow] duration-400 hover:-translate-y-1 hover:border-accent-primary/45 hover:shadow-panel">
      {/* =========================
          PRODUCT IMAGE
      ========================== */}

      <div className={`relative flex ${featured ? "aspect-[4/3] lg:aspect-[2/1]" : "aspect-[4/3]"} shrink-0 items-center justify-center bg-editorial-paper`}>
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
            isWishlisted ? "Hapus dari wishlist" : "Tambah ke wishlist"
          }
          className={`absolute right-3 top-3 z-10 rounded-full border border-forest-ink/10 bg-editorial-paper/90 p-2 text-forest-ink transition duration-200 hover:scale-105 active:scale-95 motion-reduce:transform-none ${
            isWishlisted ? "text-red-700" : "hover:text-red-700"
          }`}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Image */}

        <img
          src={getProductImage(product.name, product.image)}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/images/products/placeholder.webp";
          }}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain p-5 transition-transform duration-400 group-hover:scale-[1.05] sm:p-7"
        />
      </div>

      {/* =========================
          PRODUCT INFO
      ========================== */}

      <div className="p-4 sm:p-5">
        {/* Product Name */}

        <h3 className="mb-2 line-clamp-2 min-h-12 font-display text-lg font-normal leading-snug text-text-primary">
          {product.name}
        </h3>

        {/* =========================
            RATING
        ========================== */}

        <div className="mb-3 flex min-h-5 items-center gap-1 text-sm">
          <Star size={15} className="fill-amber-400 text-amber-400" />

          <span className="font-medium text-text-primary">{product.rating}</span>

          <span className="text-sm text-text-secondary">({product.reviews} review)</span>
        </div>

        {/* =========================
            PRICE
        ========================== */}

        <div className="mb-4 min-h-12">
          <p className="text-lg font-medium text-text-primary">
            Rp {product.price.toLocaleString("id-ID")}
          </p>

          {product.oldPrice && Number(product.oldPrice) > Number(product.price) && (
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
          className="flex w-full items-center justify-center gap-2 border border-midnight-border px-4 py-3 text-sm font-medium text-text-primary transition duration-200 hover:border-accent-primary hover:bg-elevated-panel active:scale-[.99] focus-visible:outline-2 focus-visible:outline-accent-primary"
        >
          <ShoppingCart size={18} />
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
