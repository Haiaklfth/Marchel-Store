import { Link } from "react-router-dom";
import BrandLogo from "../brand/BrandLogo";

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 mt-20">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link to="/" aria-label="Marchel Store, halaman utama" className="mb-5 inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-accent-primary">
              <BrandLogo size="lg" />
            </Link>

            <p className="text-gray-400 leading-relaxed max-w-md">
              Jelajahi produk elektronik, gadget, fashion, dan lifestyle melalui katalog Marchel Store.
            </p>

            {/* Contact */}
            <div className="mt-6 space-y-3 text-sm">

              <p>Informasi kontak resmi akan ditambahkan setelah tersedia.</p>

            </div>

          </div>

          {/* Tentang Kami */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Tentang Kami
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li><Link to="/about" className="hover:text-white">Tentang Marchel Store</Link></li>
              <li><Link to="/careers" className="hover:text-white">Karir</Link></li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link to="/partners" className="hover:text-white">Partner</Link></li>
            </ul>
          </div>

          {/* Bantuan */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Bantuan
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li><Link to="/help" className="hover:text-white">Pusat Bantuan</Link></li>
              <li><Link to="/how-to-shop" className="hover:text-white">Cara Belanja</Link></li>
              <li><Link to="/shipping" className="hover:text-white">Pengiriman</Link></li>
              <li><Link to="/returns" className="hover:text-white">Pengembalian</Link></li>
            </ul>
          </div>

          {/* Kebijakan */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Kebijakan
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li><Link to="/privacy" className="hover:text-white">Kebijakan Privasi</Link></li>
              <li><Link to="/terms" className="hover:text-white">Syarat &amp; Ketentuan</Link></li>
              <li><Link to="/security" className="hover:text-white">Keamanan</Link></li>
              <li><Link to="/user-terms" className="hover:text-white">Ketentuan Pengguna</Link></li>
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

              <span className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                IG
              </span>

              <span className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                FB
              </span>

              <span className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                X
              </span>

              <span className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                TT
              </span>

            </div>
          </div>

          {/* Payment */}
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-500">
              Informasi pembayaran mengikuti opsi yang tersedia saat checkout.
            </p>

            <p className="text-white font-semibold mt-2">
              Detail pembayaran akan ditampilkan sebelum pesanan dikirim.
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
