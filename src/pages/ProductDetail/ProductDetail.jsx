
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Heart } from "lucide-react";
import products from "../../data/products";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // FIND PRODUCT
  const product = products.find((item) => item.id === Number(id));

  // STATE
  const [quantity, setQuantity] = useState(1);

  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0] || ""
  );

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || ""
  );

  const [isWishlisted, setIsWishlisted] = useState(() => {
    if (!product) return false;

    try {
      const wishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      return wishlist.some((item) => item.id === product.id);
    } catch {
      return false;
    }
  });

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Produk tidak ditemukan
        </h1>

        <p className="mt-3 text-gray-500">
          Produk yang kamu cari tidak tersedia.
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

  // QUANTITY
  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity((previous) => previous + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((previous) => previous - 1);
    }
  };

  // READ CART SAFELY
  const getCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    if (!Array.isArray(cart)) {
      throw new Error("Data keranjang tidak valid");
    }

    return cart;
  };

  // CREATE PRODUCT ITEM
  const createCartItem = () => ({
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    oldPrice: product.oldPrice,
    discount: product.discount,
    rating: product.rating,
    reviews: product.reviews,
    stock: product.stock,
    image: product.image,
    colors: product.colors || [],
    sizes: product.sizes || [],
    selectedColor,
    selectedSize,
    quantity,
  });

  // ADD TO CART
  const addToCart = () => {
    if (product.stock < 1 || quantity > product.stock) {
      alert("Jumlah produk melebihi stok yang tersedia.");
      return;
    }

    try {
      const existingCart = getCart();

      const existingItemIndex = existingCart.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );

      let updatedCart;

      if (existingItemIndex !== -1) {
        updatedCart = [...existingCart];

        const currentQuantity = Number(
          updatedCart[existingItemIndex].quantity || 1
        );

        if (currentQuantity + quantity > product.stock) {
          alert(
            `Stok tidak cukup. Maksimal ${product.stock} unit untuk produk ini.`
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

      alert("Produk berhasil ditambahkan ke keranjang!");
    } catch (error) {
      console.error("Gagal menambahkan produk:", error);
      alert("Gagal menambahkan produk ke keranjang. Coba lagi.");
    }
  };

  // BUY NOW
  const buyNow = () => {
    if (product.stock < 1 || quantity > product.stock) {
      alert("Jumlah produk melebihi stok yang tersedia.");
      return;
    }

    try {
      const existingCart = getCart();

      const existingItemIndex = existingCart.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );

      let updatedCart;

      if (existingItemIndex !== -1) {
        updatedCart = [...existingCart];

        const currentQuantity = Number(
          updatedCart[existingItemIndex].quantity || 1
        );

        if (currentQuantity + quantity > product.stock) {
          alert(
            `Stok tidak cukup. Maksimal ${product.stock} unit untuk produk ini.`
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
    } catch (error) {
      console.error("Gagal memproses pembelian:", error);
      alert("Gagal memproses pembelian. Coba lagi.");
    }
  };

  // WISHLIST
  const toggleWishlist = () => {
    try {
      const existingWishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      if (!Array.isArray(existingWishlist)) {
        throw new Error("Data wishlist tidak valid");
      }

      const isAlreadyWishlist = existingWishlist.some(
        (item) => item.id === product.id
      );

      let updatedWishlist;

      if (isAlreadyWishlist) {
        updatedWishlist = existingWishlist.filter(
          (item) => item.id !== product.id
        );

        setIsWishlisted(false);
      } else {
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

      localStorage.setItem(
        "wishlist",
        JSON.stringify(updatedWishlist)
      );

      window.dispatchEvent(new Event("wishlistUpdated"));
    } catch (error) {
      console.error("Gagal memperbarui wishlist:", error);
      alert("Gagal memperbarui wishlist. Coba lagi.");
    }
  };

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
        {product.category}
        {" / "}
        {product.name}
      </div>

      {/* MAIN PRODUCT */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* PRODUCT IMAGE */}
        <div>
          <div className="flex h-[350px] items-center justify-center overflow-hidden rounded-3xl bg-gray-50 sm:h-[450px] lg:h-[550px]">
            <img
              src={product.image}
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
                  src={product.image}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = "/images/products/placeholder.webp";
                  }}
                  alt={`${product.name} thumbnail ${thumbnail}`}
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* PRODUCT INFO */}
        <div>
          <p className="mb-3 font-medium text-blue-600">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {product.name}
          </h1>

          {/* RATING */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="text-xl text-yellow-400">★</span>
              <span className="font-semibold">{product.rating}</span>
            </div>

            <span className="text-gray-400">•</span>

            <span className="text-gray-500">
              {product.reviews} review
            </span>

            <span className="text-gray-400">•</span>

            <span
              className={`font-medium ${
                product.stock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.stock > 0 ? "Stok tersedia" : "Stok habis"}
            </span>
          </div>

          {/* PRICE */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-3xl font-bold text-blue-600">
                Rp {product.price.toLocaleString("id-ID")}
              </p>

              {product.discount > 0 && (
                <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
                  -{product.discount}%
                </span>
              )}
            </div>

            {product.oldPrice > product.price && (
              <p className="mt-1 text-gray-400 line-through">
                Rp {product.oldPrice.toLocaleString("id-ID")}
              </p>
            )}
          </div>

          <div className="my-7 border-t border-gray-200" />

          {/* COLOR */}
          {product.colors?.length > 0 && (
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

          {/* SIZE / STORAGE */}
          {product.sizes?.length > 0 && (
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

          {/* QUANTITY */}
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

              <span className="w-14 text-center font-semibold">
                {quantity}
              </span>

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

          {/* ACTION BUTTONS */}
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
            <Heart
              size={20}
              fill={isWishlisted ? "currentColor" : "none"}
            />

            {isWishlisted
              ? "Hapus dari Wishlist"
              : "Tambah ke Wishlist"}
          </button>
        </div>
      </div>

      {/* PRODUCT DESCRIPTION */}
      <div className="mt-20 border-t border-gray-200 pt-12">
        <h2 className="text-2xl font-bold text-gray-900">
          Deskripsi Produk
        </h2>

        <p className="mt-4 max-w-4xl leading-relaxed text-gray-500">
          {product.name} merupakan produk berkualitas yang dirancang
          untuk memberikan pengalaman terbaik bagi pengguna. Produk ini
          cocok untuk kebutuhan sehari-hari, produktivitas, hiburan,
          maupun aktivitas lainnya.
        </p>
      </div>
    </section>
  );
}

export default ProductDetail;
