import { ShoppingCart, Star, TrendingUp } from "lucide-react";

const bestSellerProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro 128GB",
    price: 12999000,
    sold: 1250,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600",
  },
  {
    id: 2,
    name: "Nike Air Jordan",
    price: 1899000,
    sold: 980,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600",
  },
  {
    id: 3,
    name: "MacBook Air M2",
    price: 14999000,
    sold: 756,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    price: 4299000,
    sold: 642,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600",
  },
  {
    id: 5,
    name: "PlayStation 5",
    price: 8299000,
    sold: 534,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600",
  },
];

function BestSeller() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      {/* Header */}
      <div className="mb-10 flex items-end justify-between">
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

        <button className="font-medium text-blue-600 transition hover:text-blue-700">
          Lihat Semua →
        </button>
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
        {bestSellerProducts.map((product, index) => (
          <div
            key={product.id}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Image */}
            <div className="relative flex h-48 items-center justify-center bg-slate-50">
              {/* Ranking */}
              <div className="absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                #{index + 1}
              </div>

              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-5 transition duration-300 group-hover:scale-105"
              />
            </div>

            {/* Info */}
            <div className="p-5">
              <h3 className="mb-3 line-clamp-2 font-semibold text-slate-900">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="mb-3 flex items-center gap-1 text-sm">
                <Star
                  size={16}
                  className="fill-yellow-400 text-yellow-400"
                />

                <span className="font-medium">
                  {product.rating}
                </span>

                <span className="text-slate-400">
                  •
                </span>

                <span className="text-slate-500">
                  {product.sold.toLocaleString("id-ID")} terjual
                </span>
              </div>

              {/* Price */}
              <p className="mb-4 text-lg font-bold text-blue-600">
                Rp {product.price.toLocaleString("id-ID")}
              </p>

              {/* Button */}
              <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-600 px-4 py-3 font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white">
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