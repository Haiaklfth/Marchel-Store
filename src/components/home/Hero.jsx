import { useNavigate } from "react-router-dom";
import HeroImage from "./HeroImage";

function Hero() {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate("/product");
  };

  const handleViewCatalog = () => {
    navigate("/product");
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* KIRI - Banner Promo */}
        <div className="relative min-h-[500px]">
          {/* Background + Slider */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl bg-blue-600">
            <HeroImage />
          </div>

          {/* Card Gratis Ongkir */}
          <div className="absolute left-6 top-1/2 z-30 -translate-y-1/2 rounded-2xl bg-white px-6 py-4 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                🚚
              </div>

              <div>
                <h3 className="text-lg font-semibold">Gratis Ongkir</h3>

                <p className="text-sm text-gray-500">Seluruh Indonesia</p>
              </div>
            </div>
          </div>

          {/* Card Pesanan */}
          <div className="absolute bottom-10 right-6 z-30 rounded-2xl bg-white px-6 py-4 shadow-xl">
            <h3 className="font-semibold">✓ Pesanan Dikonfirmasi</h3>

            <div className="mt-2 h-2 w-48 rounded-full bg-gray-200">
              <div className="h-full w-3/4 rounded-full bg-green-500" />
            </div>

            <p className="mt-2 text-sm text-gray-500">Dalam Pengiriman • 75%</p>
          </div>
        </div>

        {/* KANAN - TEXT HERO */}
        <div>
          <h1 className="text-5xl font-bold leading-tight text-gray-900 lg:text-6xl">
            Belanja Lebih
            <br />
            <span className="text-blue-600">Cerdas,</span> Hidup Lebih Baik.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">
            Temukan jutaan produk pilihan dari berbagai brand terpercaya dengan
            harga terbaik.
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={handleShopNow}
              className="rounded-xl bg-blue-600 px-8 py-4 text-white transition duration-300 hover:scale-105 hover:bg-blue-700"
            >
              Belanja Sekarang
            </button>

            <button
              type="button"
              onClick={handleViewCatalog}
              className="rounded-xl border border-gray-300 px-8 py-4 transition duration-300 hover:scale-105 hover:bg-gray-100"
            >
              Lihat Katalog
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
