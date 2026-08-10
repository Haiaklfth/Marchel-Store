import { useEffect, useState } from "react";
import { Clock, ShoppingCart } from "lucide-react";

const flashSaleProducts = [
  {
    id: 1,
    name: "Wireless Earbuds Pro",
    price: 399000,
    originalPrice: 699000,
    discount: 43,
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
  },
  {
    id: 2,
    name: "Smartwatch Sport",
    price: 599000,
    originalPrice: 899000,
    discount: 33,
    stock: 8,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Gaming Mouse RGB",
    price: 299000,
    originalPrice: 499000,
    discount: 40,
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
  },
  {
    id: 4,
    name: "Sneakers Casual",
    price: 799000,
    originalPrice: 1199000,
    discount: 33,
    stock: 6,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
];

function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          return {
            hours: 0,
            minutes: 0,
            seconds: 0,
          };
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="text-2xl">🔥</span>

            <p className="font-semibold text-red-500">
              Flash Sale
            </p>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Diskon Besar Hari Ini
          </h2>

          <p className="mt-2 text-slate-500">
            Jangan sampai kehabisan!
          </p>
        </div>

        {/* Countdown */}
        <div className="flex items-center gap-3">
          <Clock className="text-red-500" size={22} />

          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-red-500 px-3 py-2 text-lg font-bold text-white">
              {String(timeLeft.hours).padStart(2, "0")}
            </div>

            <span className="font-bold text-red-500">:</span>

            <div className="rounded-lg bg-red-500 px-3 py-2 text-lg font-bold text-white">
              {String(timeLeft.minutes).padStart(2, "0")}
            </div>

            <span className="font-bold text-red-500">:</span>

            <div className="rounded-lg bg-red-500 px-3 py-2 text-lg font-bold text-white">
              {String(timeLeft.seconds).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {flashSaleProducts.map((product) => (
          <div
            key={product.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Image */}
            <div className="relative flex h-52 items-center justify-center bg-slate-50">
              <span className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
                -{product.discount}%
              </span>

              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-6"
              />
            </div>

            {/* Info */}
            <div className="p-5">
              <h3 className="mb-3 font-semibold text-slate-900">
                {product.name}
              </h3>

              <p className="text-xl font-bold text-blue-600">
                Rp {product.price.toLocaleString("id-ID")}
              </p>

              <p className="mt-1 text-sm text-slate-400 line-through">
                Rp {product.originalPrice.toLocaleString("id-ID")}
              </p>

              {/* Stock */}
              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-slate-500">
                    Stok tersisa
                  </span>

                  <span className="font-semibold text-red-500">
                    {product.stock}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-red-500"
                    style={{
                      width: `${Math.max(
                        20,
                        product.stock * 5
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700">
                <ShoppingCart size={18} />
                Beli Sekarang
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FlashSale;