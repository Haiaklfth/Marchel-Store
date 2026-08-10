import { Heart, Star, ShoppingCart } from "lucide-react";

function ProductCard({ product }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      
      {/* Product Image */}
      <div className="relative flex h-56 items-center justify-center bg-slate-50">
        
        {product.discount && (
          <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            -{product.discount}%
          </span>
        )}

        <button className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm transition hover:text-red-500">
          <Heart size={18} />
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain p-6 transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="mb-2 line-clamp-2 text-base font-semibold text-slate-900">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="mb-3 flex items-center gap-1 text-sm">
          <Star size={16} className="fill-yellow-400 text-yellow-400" />
          <span className="font-medium">{product.rating}</span>
          <span className="text-slate-400">
            ({product.reviews} review)
          </span>
        </div>

        {/* Price */}
        <div className="mb-4">
          <p className="text-lg font-bold text-blue-600">
            Rp {product.price.toLocaleString("id-ID")}
          </p>

          {product.originalPrice && (
            <p className="text-sm text-slate-400 line-through">
              Rp {product.originalPrice.toLocaleString("id-ID")}
            </p>
          )}
        </div>

        {/* Add to Cart */}
        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700">
          <ShoppingCart size={18} />
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
}

export default ProductCard;