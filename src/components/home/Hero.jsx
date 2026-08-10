import HeroImage from "./HeroImage";

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

       {/* KIRI - Banner Promo */}
<div className="relative min-h-[500px]">

  {/* Background + Slider */}
  <div className="absolute inset-0 overflow-hidden rounded-3xl bg-blue-600">
    <HeroImage />
  </div>

  {/* Card Gratis Ongkir */}
  <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl px-6 py-4 z-30">
    <div className="flex items-center gap-4">
      
      <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
        🚚
      </div>

      <div>
        <h3 className="font-semibold text-lg">
          Gratis Ongkir
        </h3>

        <p className="text-gray-500 text-sm">
          Seluruh Indonesia
        </p>
      </div>

    </div>
  </div>

  {/* Card Pesanan */}
  <div className="absolute right-6 bottom-10 bg-white rounded-2xl shadow-xl px-6 py-4 z-30">

    <h3 className="font-semibold">
      ✓ Pesanan Dikonfirmasi
    </h3>

    <div className="mt-2 w-48 h-2 bg-gray-200 rounded-full">
      <div className="bg-green-500 w-3/4 h-full rounded-full"></div>
    </div>

    <p className="text-sm text-gray-500 mt-2">
      Dalam Pengiriman • 75%
    </p>

  </div>

</div>

        {/* =========================
            KANAN - TEXT HERO
        ========================== */}
        <div>

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
            Belanja Lebih
            <br />

            <span className="text-blue-600">
              Cerdas,
            </span>{" "}
            Hidup Lebih Baik.
          </h1>

          <p className="text-gray-500 text-lg mt-6 max-w-xl leading-relaxed">
            Temukan jutaan produk pilihan dari berbagai brand
            terpercaya dengan harga terbaik.
          </p>

          <div className="flex gap-4 mt-8">

            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 hover:scale-105 duration-300">
              Belanja Sekarang
            </button>

            <button className="border border-gray-300 px-8 py-4 rounded-xl hover:bg-gray-100 hover:scale-105 duration-300">
              Lihat Katalog
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;