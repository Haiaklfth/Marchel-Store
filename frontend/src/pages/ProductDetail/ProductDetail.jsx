import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Heart } from "lucide-react";
import { getProductById } from "../../services/productService";
import { getProductImage } from "../../utils/productImage";
import { useToast } from "../../contexts/useToast";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  // STATE PRODUK
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // STATE INTERAKSI
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [isWishlisted, setIsWishlisted] = useState(false);

  // AMBIL DETAIL PRODUK DARI BACKEND
  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      setProduct(null);
      setQuantity(1);

      try {
        const data = await getProductById(id);

        if (cancelled) return;

        // Normalisasi tipe data dari API
        const normalizedProduct = {
          ...data,
          price: Number(data.price),
          oldPrice: data.oldPrice == null ? null : Number(data.oldPrice),
          discount: Number(data.discount ?? 0),
          rating: Number(data.rating ?? 0),
          reviews: Number(data.reviews ?? 0),
          stock: Number(data.stock ?? 0),
          colors: data.colors ?? [],
          sizes: data.sizes ?? [],
        };

        setProduct(normalizedProduct);
        setSelectedColor(normalizedProduct.colors[0] || "");
        setSelectedSize(normalizedProduct.sizes[0] || "");

        // PERIKSA WISHLIST
        try {
          const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");

          setIsWishlisted(
            Array.isArray(wishlist) &&
              wishlist.some((item) => String(item.id) === String(data.id)),
          );
        } catch {
          setIsWishlisted(false);
        }
      } catch (err) {
        if (cancelled) return;

        console.error("Gagal mengambil detail produk:", err);

        setError(
          err.response?.status === 404
            ? "Produk yang kamu cari tidak ditemukan."
            : "Gagal memuat produk. Pastikan backend berjalan.",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  // LOADING
  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <p className="text-gray-500">Memuat detail produk...</p>
      </section>
    );
  }

  // ERROR ATAU PRODUK TIDAK DITEMUKAN
  if (error || !product) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Produk tidak ditemukan
        </h1>

        <p className="mt-3 text-gray-500">
          {error || "Produk yang kamu cari tidak tersedia."}
        </p>

        <button
          type="button"
          onClick={() => navigate("/product")}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Kembali ke Produk
        </button>
      </section>
    );
  }

  // TAMBAH JUMLAH
  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity((previous) => previous + 1);
    }
  };

  // KURANGI JUMLAH
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((previous) => previous - 1);
    }
  };

  // BACA KERANJANG
  const getCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    if (!Array.isArray(cart)) {
      throw new Error("Data keranjang tidak valid");
    }

    return cart;
  };

  // BUAT ITEM KERANJANG
  const createCartItem = () => ({
    id: product.id,
    name: product.name,
    category: product.categoryRef?.name || product.category,
    price: product.price,
    oldPrice: product.oldPrice,
    discount: product.discount,
    rating: product.rating,
    reviews: product.reviews,
    stock: product.stock,
    image: product.image,
    colors: product.colors,
    sizes: product.sizes,
    selectedColor,
    selectedSize,
    quantity,
  });

  // TAMBAHKAN KE KERANJANG
  const addToCart = () => {
    if (product.stock < 1 || quantity > product.stock) {
      showToast("Jumlah produk melebihi stok yang tersedia.", "error");
      return;
    }

    try {
      const existingCart = getCart();

      const existingItemIndex = existingCart.findIndex(
        (item) =>
          String(item.id) === String(product.id) &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize,
      );

      let updatedCart;

      if (existingItemIndex !== -1) {
        updatedCart = [...existingCart];

        const currentQuantity = Number(
          updatedCart[existingItemIndex].quantity || 1,
        );

        if (currentQuantity + quantity > product.stock) {
          showToast(
            `Stok tidak cukup. Maksimal ${product.stock} unit untuk produk ini.`,
            "error",
          );
          return;
        }

        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: currentQuantity + quantity,
        };
      } else {
        updatedCart = [...existingCart, createCartItem()];
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      window.dispatchEvent(new Event("cartUpdated"));

      showToast(
        `${product.name} berhasil ditambahkan ke keranjang!`,
        "success",
      );
    } catch (err) {
      console.error("Gagal menambahkan produk:", err);

      showToast("Gagal menambahkan produk ke keranjang. Coba lagi.", "error");
    }
  };

  // BELI SEKARANG
  const buyNow = () => {
    if (product.stock < 1 || quantity > product.stock) {
      showToast("Jumlah produk melebihi stok yang tersedia.", "error");
      return;
    }

    try {
      const existingCart = getCart();

      const existingItemIndex = existingCart.findIndex(
        (item) =>
          String(item.id) === String(product.id) &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize,
      );

      let updatedCart;

      if (existingItemIndex !== -1) {
        updatedCart = [...existingCart];

        const currentQuantity = Number(
          updatedCart[existingItemIndex].quantity || 1,
        );

        if (currentQuantity + quantity > product.stock) {
          showToast(
            `Stok tidak cukup. Maksimal ${product.stock} unit untuk produk ini.`,
            "error",
          );
          return;
        }

        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: currentQuantity + quantity,
        };
      } else {
        updatedCart = [...existingCart, createCartItem()];
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      window.dispatchEvent(new Event("cartUpdated"));

      navigate("/checkout");
    } catch (err) {
      console.error("Gagal memproses pembelian:", err);

      showToast("Gagal memproses pembelian. Coba lagi.", "error");
    }
  };

  // WISHLIST
  const toggleWishlist = () => {
    try {
      const existingWishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]",
      );

      if (!Array.isArray(existingWishlist)) {
        throw new Error("Data wishlist tidak valid");
      }

      const isAlreadyWishlist = existingWishlist.some(
        (item) => String(item.id) === String(product.id),
      );

      let updatedWishlist;

      if (isAlreadyWishlist) {
        updatedWishlist = existingWishlist.filter(
          (item) => String(item.id) !== String(product.id),
        );
      } else {
        const wishlistItem = {
          id: product.id,
          name: product.name,
          category: product.categoryRef?.name || product.category,
          price: product.price,
          oldPrice: product.oldPrice,
          discount: product.discount,
          rating: product.rating,
          reviews: product.reviews,
          image: product.image,
        };

        updatedWishlist = [...existingWishlist, wishlistItem];
      }

      localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

      setIsWishlisted(!isAlreadyWishlist);

      window.dispatchEvent(new Event("wishlistUpdated"));

      showToast(
        isAlreadyWishlist
          ? `${product.name} dihapus dari wishlist.`
          : `${product.name} berhasil ditambahkan ke wishlist!`,
        "success",
      );
    } catch (err) {
      console.error("Gagal memperbarui wishlist:", err);

      showToast("Gagal memperbarui wishlist. Coba lagi.", "error");
    }
  };

  // FORMAT HARGA
  const formatPrice = (price) => Number(price).toLocaleString("id-ID");

  // RENDER
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      {/* BREADCRUMB */}
      <div className="mb-8 text-sm text-gray-500">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="hover:text-blue-600"
        >
          Home
        </button>

        {" / "}
        {product.categoryRef?.name || product.category}
        {" / "}
        {product.name}
      </div>

      {/* PRODUK UTAMA */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* GAMBAR PRODUK */}
        <div>
          <div className="flex h-[350px] items-center justify-center overflow-hidden rounded-3xl bg-gray-50 sm:h-[450px] lg:h-[550px]">
            <img
              src={getProductImage(product.name, product.image)}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/images/products/placeholder.webp";
              }}
              alt={product.name}
              className="h-full w-full object-contain p-8 sm:p-12"
            />
          </div>

          {/* THUMBNAILS */}
          <div className="mt-4 flex gap-4">
            {[1, 2, 3].map((thumbnail) => (
              <div
                key={thumbnail}
                className={`h-20 w-20 overflow-hidden rounded-xl bg-gray-50 ${
                  thumbnail === 1
                    ? "border-2 border-blue-600"
                    : "border border-gray-200"
                }`}
              >
                <img
                  src={getProductImage(product.name, product.image)}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src =
                      "/images/products/placeholder.webp";
                  }}
                  alt={`${product.name} thumbnail ${thumbnail}`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* INFORMASI PRODUK */}
        <div>
          <p className="mb-3 font-medium text-blue-600">
            {product.categoryRef?.name || product.category}
          </p>

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {product.name}
          </h1>

          {/* RATING DAN STOK */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="text-xl text-yellow-400">★</span>

              <span className="font-semibold">{product.rating}</span>
            </div>

            <span className="text-gray-400">•</span>

            <span className="text-gray-500">{product.reviews} review</span>

            <span className="text-gray-400">•</span>

            <span
              className={`font-medium ${
                product.stock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.stock > 0 ? "Stok tersedia" : "Stok habis"}
            </span>
          </div>

          {/* HARGA */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-3xl font-bold text-blue-600">
                Rp {formatPrice(product.price)}
              </p>

              {product.discount > 0 && (
                <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
                  -{product.discount}%
                </span>
              )}
            </div>

            {product.oldPrice != null && product.oldPrice > product.price && (
              <p className="mt-1 text-gray-400 line-through">
                Rp {formatPrice(product.oldPrice)}
              </p>
            )}
          </div>

          <div className="my-7 border-t border-gray-200" />

          {/* PILIH WARNA */}
          {product.colors.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold">Warna</h3>

              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-xl border px-4 py-2 transition ${
                      selectedColor === color
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PILIH UKURAN / PENYIMPANAN */}
          {product.sizes.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-3 font-semibold">Pilihan</h3>

              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-xl border px-5 py-2 transition ${
                      selectedSize === size
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* JUMLAH PRODUK */}
          <div className="mt-6">
            <h3 className="mb-3 font-semibold">Jumlah</h3>

            <div className="flex w-fit items-center overflow-hidden rounded-xl border border-gray-200">
              <button
                type="button"
                onClick={decreaseQuantity}
                disabled={quantity <= 1}
                aria-label="Kurangi jumlah"
                className="h-11 w-12 text-xl transition hover:bg-gray-100 disabled:opacity-40"
              >
                −
              </button>

              <span className="w-14 text-center font-semibold">{quantity}</span>

              <button
                type="button"
                onClick={increaseQuantity}
                disabled={quantity >= product.stock}
                aria-label="Tambah jumlah"
                className="h-11 w-12 text-xl transition hover:bg-gray-100 disabled:opacity-40"
              >
                +
              </button>
            </div>

            <p className="mt-2 text-sm text-gray-400">
              {product.stock} unit tersedia
            </p>
          </div>

          {/* TOMBOL AKSI */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={addToCart}
              disabled={product.stock < 1}
              className="rounded-xl border-2 border-blue-600 py-4 font-semibold text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Tambah ke Keranjang
            </button>

            <button
              type="button"
              onClick={buyNow}
              disabled={product.stock < 1}
              className="rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Beli Sekarang
            </button>
          </div>

          {/* WISHLIST */}
          <button
            type="button"
            onClick={toggleWishlist}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-2 py-4 font-semibold transition ${
              isWishlisted
                ? "border-red-500 bg-red-50 text-red-500"
                : "border-gray-200 text-gray-700 hover:border-red-400 hover:text-red-500"
            }`}
          >
            <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />

            {isWishlisted ? "Hapus dari Wishlist" : "Tambah ke Wishlist"}
          </button>
        </div>
      </div>

      {/* DESKRIPSI PRODUK */}
      <div className="mt-20 border-t border-gray-200 pt-12">
        <h2 className="text-2xl font-bold text-gray-900">Deskripsi Produk</h2>

        <p className="mt-4 max-w-4xl leading-relaxed text-gray-500">
          {product.description ||
            `${product.name} merupakan produk berkualitas untuk kebutuhan sehari-hari.`}
        </p>
      </div>
    </section>
  );
}

export default ProductDetail;
