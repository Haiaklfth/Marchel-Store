import { useState } from "react";
import { useParams } from "react-router-dom";
import { Heart } from "lucide-react";
import products from "../../data/products";

function ProductDetail() {
  const { id } = useParams();

  // =========================
  // FIND PRODUCT
  // =========================

  const product = products.find(
    (item) => item.id === Number(id)
  );

  // =========================
  // STATE
  // =========================

  const [quantity, setQuantity] = useState(1);

  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0] || ""
  );

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || ""
  );

  const [isWishlisted, setIsWishlisted] = useState(() => {
    if (!product) return false;

    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    return wishlist.some(
      (item) => item.id === product.id
    );
  });

  // =========================
  // PRODUCT NOT FOUND
  // =========================

  if (!product) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Produk tidak ditemukan
        </h1>

        <p className="text-gray-500 mt-3">
          Produk yang kamu cari tidak tersedia.
        </p>
      </section>
    );
  }

  // =========================
  // QUANTITY
  // =========================

  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  // =========================
  // ADD TO CART
  // =========================

  const addToCart = () => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const existingItemIndex = existingCart.findIndex(
      (item) =>
        item.id === product.id &&
        item.selectedColor === selectedColor &&
        item.selectedSize === selectedSize
    );

    let updatedCart;

    if (existingItemIndex !== -1) {
      updatedCart = [...existingCart];

      const newQuantity =
        updatedCart[existingItemIndex].quantity + quantity;

      updatedCart[existingItemIndex].quantity = Math.min(
        newQuantity,
        product.stock
      );
    } else {
      const newItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        selectedColor,
        selectedSize,
        quantity,
      };

      updatedCart = [...existingCart, newItem];
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("cartUpdated")
    );

    alert("Produk berhasil ditambahkan ke keranjang!");
  };

  // =========================
  // WISHLIST
  // =========================

  const toggleWishlist = () => {
    const existingWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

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

    window.dispatchEvent(
      new Event("wishlistUpdated")
    );
  };

  // =========================
  // RENDER
  // =========================

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      {/* =========================
          BREADCRUMB
      ========================== */}

      <div className="mb-8 text-sm text-gray-500">
        Home / {product.category} / {product.name}
      </div>

      {/* =========================
          MAIN PRODUCT
      ========================== */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* =========================
            PRODUCT IMAGE
        ========================== */}

        <div>

          <div className="bg-gray-50 rounded-3xl h-[550px] flex items-center justify-center overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-12"
            />
          </div>

          {/* Thumbnail */}

          <div className="flex gap-4 mt-4">

            <div className="w-20 h-20 rounded-xl border-2 border-blue-600 bg-gray-50 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="w-20 h-20 rounded-xl border border-gray-200 bg-gray-50"></div>

            <div className="w-20 h-20 rounded-xl border border-gray-200 bg-gray-50"></div>

          </div>

        </div>

        {/* =========================
            PRODUCT INFO
        ========================== */}

        <div>

          {/* Category */}

          <p className="text-blue-600 font-medium mb-3">
            {product.category}
          </p>

          {/* Name */}

          <h1 className="text-4xl font-bold text-gray-900">
            {product.name}
          </h1>

          {/* Rating */}

          <div className="flex items-center gap-3 mt-4">

            <div className="flex items-center gap-1">

              <span className="text-yellow-400 text-xl">
                ★
              </span>

              <span className="font-semibold">
                {product.rating}
              </span>

            </div>

            <span className="text-gray-400">
              •
            </span>

            <span className="text-gray-500">
              {product.reviews} review
            </span>

            <span className="text-gray-400">
              •
            </span>

            <span className="text-green-600 font-medium">
              Stok tersedia
            </span>

          </div>

          {/* =========================
              PRICE
          ========================== */}

          <div className="mt-6">

            <div className="flex items-center gap-3">

              <p className="text-3xl font-bold text-blue-600">
                Rp {product.price.toLocaleString("id-ID")}
              </p>

              <span className="bg-red-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                -{product.discount}%
              </span>

            </div>

            <p className="text-gray-400 line-through mt-1">
              Rp {product.oldPrice.toLocaleString("id-ID")}
            </p>

          </div>

          <div className="border-t border-gray-200 my-7"></div>

          {/* =========================
              COLOR
          ========================== */}

          {product.colors?.length > 0 && (
            <div>

              <h3 className="font-semibold mb-3">
                Warna
              </h3>

              <div className="flex flex-wrap gap-3">

                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-xl border transition ${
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

          {/* =========================
              SIZE / STORAGE
          ========================== */}

          {product.sizes?.length > 0 && (
            <div className="mt-6">

              <h3 className="font-semibold mb-3">
                Pilihan
              </h3>

              <div className="flex flex-wrap gap-3">

                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-5 py-2 rounded-xl border transition ${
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

          {/* =========================
              QUANTITY
          ========================== */}

          <div className="mt-6">

            <h3 className="font-semibold mb-3">
              Jumlah
            </h3>

            <div className="flex items-center w-fit border border-gray-200 rounded-xl overflow-hidden">

              <button
                onClick={decreaseQuantity}
                className="w-12 h-11 hover:bg-gray-100 text-xl"
              >
                −
              </button>

              <span className="w-14 text-center font-semibold">
                {quantity}
              </span>

              <button
                onClick={increaseQuantity}
                className="w-12 h-11 hover:bg-gray-100 text-xl"
              >
                +
              </button>

            </div>

            <p className="text-sm text-gray-400 mt-2">
              {product.stock} unit tersedia
            </p>

          </div>

          {/* =========================
              BUTTONS
          ========================== */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

            <button
              onClick={addToCart}
              className="border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-semibold hover:bg-blue-50 transition"
            >
              Tambah ke Keranjang
            </button>

            <button
              className="bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Beli Sekarang
            </button>

          </div>

          {/* =========================
              WISHLIST BUTTON
          ========================== */}

          <button
            onClick={toggleWishlist}
            className={`w-full mt-4 py-4 rounded-xl font-semibold border-2 flex items-center justify-center gap-2 transition ${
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

      {/* =========================
          PRODUCT DESCRIPTION
      ========================== */}

      <div className="mt-20 border-t border-gray-200 pt-12">

        <h2 className="text-2xl font-bold text-gray-900">
          Deskripsi Produk
        </h2>

        <p className="text-gray-500 leading-relaxed max-w-4xl mt-4">
          {product.name} merupakan produk berkualitas yang
          dirancang untuk memberikan pengalaman terbaik bagi
          pengguna. Produk ini cocok untuk kebutuhan sehari-hari,
          produktivitas, hiburan, maupun aktivitas lainnya.
        </p>

      </div>

    </section>
  );
}

export default ProductDetail;