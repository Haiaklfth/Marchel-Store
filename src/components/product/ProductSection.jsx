import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro 128GB",
    price: 12999000,
    originalPrice: 14999000,
    discount: 13,
    rating: 4.9,
    reviews: 128,
    image: "/images/products/iphone-15-pro.webp",
  },
  {
    id: 2,
    name: "MacBook Air M2",
    price: 14999000,
    originalPrice: 16999000,
    discount: 12,
    rating: 4.8,
    reviews: 96,
    image: "/images/products/macbook-air-m2.webp",
  },
  {
    id: 3,
    name: "Nike Air Jordan",
    price: 1899000,
    originalPrice: 2499000,
    discount: 24,
    rating: 4.8,
    reviews: 214,
    image: "/images/products/nike-air-jordan.webp",
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    price: 4299000,
    originalPrice: 4999000,
    discount: 14,
    rating: 4.9,
    reviews: 187,
    image: "/images/products/sony-wh1000xm5.webp",
  },
  {
    id: 5,
    name: "PlayStation 5",
    price: 8299000,
    rating: 4.9,
    reviews: 321,
    image: "/images/products/playstation-5-controller.webp",
  },
  {
    id: 6,
    name: "Samsung Galaxy S24",
    price: 11999000,
    originalPrice: 13999000,
    discount: 14,
    rating: 4.8,
    reviews: 154,
    image: "/images/products/samsung-galaxy-s24.webp",
  },
  {
    id: 7,
    name: "Gaming Keyboard Mechanical",
    price: 799000,
    originalPrice: 999000,
    discount: 20,
    rating: 4.7,
    reviews: 89,
    image: "/images/products/mechanical-keyboard.webp",
  },
  {
    id: 8,
    name: "Smartwatch Series 9",
    price: 3299000,
    rating: 4.8,
    reviews: 76,
    image: "/images/products/apple-watch-series-9.webp",
  },
];

function ProductSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      
      {/* Section Header */}
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="mb-2 font-medium text-blue-600">
            Pilihan Terbaik
          </p>

          <h2 className="text-3xl font-bold text-slate-900">
            Produk Unggulan
          </h2>

          <p className="mt-2 text-slate-500">
            Produk pilihan dengan harga terbaik untuk kamu.
          </p>
        </div>

        <Link to="/product" className="font-medium text-blue-600 hover:text-blue-700">
          Lihat Semua →
        </Link>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;