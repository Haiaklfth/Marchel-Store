
import { useNavigate } from "react-router-dom";

function CategoryCard({ name, slug, icon }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product?category=${encodeURIComponent(slug || name)}`);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Lihat produk kategori ${name}`}
      className="flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl">
        {icon}
      </div>

      <h3 className="font-medium text-gray-900">{name}</h3>
    </button>
  );
}

export default CategoryCard;
