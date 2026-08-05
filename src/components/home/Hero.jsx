import HeroImage from "./HeroImage";
function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 items-center gap-16">

      <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-medium">
        🔥 Flash Sale Aktif
      </span>

      <h1 className="text-6xl font-bold mt-6 leading-tight">
        Belanja Lebih
        <br />
        <span className="text-blue-600">
          Cerdas,
        </span>{" "}
        Hidup Lebih Baik.
      </h1>

      <p className="text-gray-500 text-lg mt-6 max-w-xl">
        Temukan jutaan produk pilihan dari berbagai brand
        terpercaya dengan harga terbaik.
      </p>

      <div className="flex gap-4 mt-8">

        <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:scale-105 hover:bg-blue-700 duration-300">
          Belanja Sekarang
        </button>

        <button className="border px-8 py-4 rounded-xl hover:bg-gray-100 hover:scale-105 duration-300">
          Lihat Katalog
        </button>

      </div>
      
      <HeroImage />

    </section>
  );
}

export default Hero;