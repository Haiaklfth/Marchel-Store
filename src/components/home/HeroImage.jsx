function HeroImage() {
  return (
    <div className="relative flex justify-center items-center">
      {/* Card utama */}
      <div className="w-[480px] h-[500px] rounded-3xl overflow-hidden shadow-2xl">
        <img
          src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
          alt="Hero"
          className="w-full h-full object-cover"
        />
      </div>
      {/* Card Gratis Ongkir */}
      <div className="absolute left-0 top-24 bg-white rounded-2xl shadow-lg px-6 py-4">
        <h3 className="font-semibold"> Geratis Ongkir</h3>
        <p className="text-gray-500 text-sm">Seluruh Indonesia</p>
      </div>

      {/* Card Pesanan */}
      <div className="absolute right-0 bottom-10 bg-white rounded-2xl shadow-lg px-6 py-4">
        <h3 className="font-semibold">✔ Pesanan Dikonfirmasi</h3>

        <div className="mt-2 w-48 h-2 bg-gray-200 rounded-full">
          <div className="bg-green-500 w-3/4 h-full rounded-full"></div>
        </div>

        <p className="text-sm text-gray-500 mt-2">Dalam Pengiriman • 75%</p>
      </div>
    </div>
  );
}

export default HeroImage;
