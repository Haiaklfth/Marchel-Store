
import { ShoppingCart, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const bestSellerProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro 128GB",
    category: "Smartphone",
    price: 12999000,
    sold: 1250,
    rating: 4.9,
    stock: 20,
    image:
      "/images/products/iphone-15-pro.webp",
  },
  {
    id: 2,
    name: "Nike Air Jordan",
    category: "Sepatu",
    price: 1899000,
    sold: 980,
    rating: 4.8,
    stock: 20,
    image:
      "/images/products/nike-air-jordan.webp",
  },
  {
    id: 3,
    name: "MacBook Air M2",
    category: "Laptop",
    price: 14999000,
    sold: 756,
    rating: 4.8,
    stock: 20,
    image:
      "/images/products/macbook-air-m2.webp",
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    category: "Aksesoris",
    price: 4299000,
    sold: 642,
    rating: 4.9,
    stock: 20,
    image:
      "/images/products/sony-wh1000xm5.webp",
  },
  {
    id: 5,
    name: "PlayStation 5",
    category: "Gaming",
    price: 8299000,
    sold: 534,
    rating: 4.9,
    stock: 20,
    image:
      "/images/products/playstation-5-controller.webp",
  },
];

function BestSeller() {
  const handleAddToCart = (product) => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      if (!Array.isArray(savedCart)) {
        throw new Error("Format keranjang tidak valid");
      }

      const existingIndex = savedCart.findIndex(
        (item) =>
          item.id === product.id &&
          !item.selectedColor &&
          !item.selectedSize
      );

      let updatedCart;

      if (existingIndex !== -1) {
        const existingQuantity = Number(
          savedCart[existingIndex].quantity || 1
        );

        if (existingQuantity >= product.stock) {
          alert("Stok produk sudah mencapai batas.");
          return;
        }

        updatedCart = [...savedCart];

        updatedCart[existingIndex] = {
          ...updatedCart[existingIndex],
          quantity: Math.min(
            existingQuantity + 1,
            product.stock
          ),
        };
      } else {
        updatedCart = [
          ...savedCart,
          {
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.image,
            quantity: 1,
            stock: product.stock,
            selectedColor: "",
            selectedSize: "",
          },
        ];
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("cartUpdated"));

      alert(`${product.name} berhasil ditambahkan ke keranjang!`);
    } catch (error) {
      console.error("Gagal menambahkan produk ke keranjang:", error);
      alert("Gagal menambahkan produk. Silakan coba lagi.");
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      {/* Header */}
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <TrendingUp className="text-blue-600" size={22} />

            <p className="font-semibold text-blue-600">
              Paling Populer
            </p>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Produk Terlaris
          </h2>

          <p className="mt-2 text-slate-500">
            Produk yang paling banyak dibeli pelanggan kami.
          </p>
        </div>

        <Link
          to="/product"
          className="shrink-0 font-medium text-blue-600 transition hover:text-blue-700"
        >
          Lihat Semua →
        </Link>
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
        {bestSellerProducts.map((product, index) => (
          <div
            key={product.id}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Image */}
            <Link
              to={`/product/${product.id}`}
              className="relative flex h-48 items-center justify-center bg-slate-50"
            >
              <div className="absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                #{index + 1}
              </div>

              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-5 transition duration-300 group-hover:scale-105"
              />
            </Link>

            {/* Info */}
            <div className="p-5">
              <Link
                to={`/product/${product.id}`}
                className="mb-3 block font-semibold text-slate-900 hover:text-blue-600"
              >
                {product.name}
              </Link>

              {/* Rating */}
              <div className="mb-3 flex items-center gap-1 text-sm">
                <Star
                  size={16}
                  className="fill-yellow-400 text-yellow-400"
                />

                <span className="font-medium">
                  {product.rating}
                </span>

                <span className="text-slate-400">•</span>

                <span className="text-slate-500">
                  {product.sold.toLocaleString("id-ID")} terjual
                </span>
              </div>

              {/* Price */}
              <p className="mb-4 text-lg font-bold text-blue-600">
                Rp {product.price.toLocaleString("id-ID")}
              </p>

              {/* Button */}
              <button
                type="button"
                onClick={() => handleAddToCart(product)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-600 px-4 py-3 font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
              >
                <ShoppingCart size={18} />
                Keranjang
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BestSeller;
