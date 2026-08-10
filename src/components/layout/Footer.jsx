function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 mt-20">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                M
              </div>

              <h2 className="text-2xl font-bold text-white">
                Marchel<span className="text-blue-500">Store</span>
              </h2>
            </div>

            <p className="text-gray-400 leading-relaxed max-w-md">
              Marchel Store adalah marketplace modern yang menyediakan
              berbagai produk pilihan dengan harga terbaik dan pengalaman
              belanja yang mudah, aman, dan nyaman.
            </p>

            {/* Contact */}
            <div className="mt-6 space-y-3 text-sm">

              <p>
                📍 Jakarta, Indonesia
              </p>

              <p>
                ✉️ support@marchelstore.com
              </p>

              <p>
                ☎️ +62 812-3456-7890
              </p>

            </div>

          </div>

          {/* Tentang Kami */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Tentang Kami
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">
                Tentang Marchel Store
              </li>

              <li className="hover:text-white cursor-pointer">
                Karir
              </li>

              <li className="hover:text-white cursor-pointer">
                Blog
              </li>

              <li className="hover:text-white cursor-pointer">
                Partner
              </li>
            </ul>
          </div>

          {/* Bantuan */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Bantuan
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">
                Pusat Bantuan
              </li>

              <li className="hover:text-white cursor-pointer">
                Cara Belanja
              </li>

              <li className="hover:text-white cursor-pointer">
                Pengiriman
              </li>

              <li className="hover:text-white cursor-pointer">
                Pengembalian
              </li>
            </ul>
          </div>

          {/* Kebijakan */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Kebijakan
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">
                Kebijakan Privasi
              </li>

              <li className="hover:text-white cursor-pointer">
                Syarat & Ketentuan
              </li>

              <li className="hover:text-white cursor-pointer">
                Keamanan
              </li>

              <li className="hover:text-white cursor-pointer">
                Ketentuan Pengguna
              </li>
            </ul>
          </div>

        </div>

        {/* Social Media */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <div>
            <p className="text-white font-semibold mb-3">
              Ikuti Kami
            </p>

            <div className="flex gap-3">

              <button className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 transition">
                IG
              </button>

              <button className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 transition">
                FB
              </button>

              <button className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 transition">
                X
              </button>

              <button className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 transition">
                TT
              </button>

            </div>
          </div>

          {/* Payment */}
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-500">
              Pembayaran Aman & Terpercaya
            </p>

            <p className="text-white font-semibold mt-2">
              VISA · Mastercard · QRIS · E-Wallet
            </p>
          </div>

        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-2">

          <p className="text-sm text-gray-500">
            © 2026 Marchel Store. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Made with ❤️ for better shopping.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;