import { Link } from "react-router-dom";
import { Search, Heart, ShoppingCart, User } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 shhadow-sm border-b">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-blue-600 w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            M
          </div>

          <h1 className="text-2xl font-bold">
            Marchel<span className="text-blue-600">Store</span>
          </h1>
        </Link>

        {/* Menu */}
        <nav className="flex gap-8 font-medium">
          <Link to="/" className="hover:text-blue-600 duration-300 hover:text-blue-600">
            Home
          </Link>

          <Link to="/product" className="hover:text-blue-600 duration-300 hover:text-blue-600">
            Products
          </Link>

          <Link to="/" className="hover:text-blue-600 duration-300 hover:text-blue-600">
            Categories
          </Link>
        </nav>

        {/* Search */}
        <div className="relative w-[420px]">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Cari produk..."
            className="w-full rounded-full border border-gray-300 pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Icon */}
        <div className="flex items-center gap-6">
          <Heart className="cursor-pointer" />
          <ShoppingCart className="cursor-pointer" />
          <User className="cursor-pointer" />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
