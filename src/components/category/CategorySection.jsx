import { useEffect, useState } from "react";
import CategoryCard from "./CategoryCard";
import { getCategories } from "../../services/categoryService";

function CategorySection() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getCategories()
      .then((result) => {
        if (active) {
          setCategories(result);
          setError("");
        }
      })
      .catch((requestError) => {
        console.error("Gagal memuat kategori Home:", requestError);
        if (active) {
          setError("Kategori belum dapat dimuat.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const categoryIcons = {
    "smartphone-tablet": "📱",
    "laptop-komputer": "💻",
    "audio-headphone": "🎧",
    gaming: "🎮",
    "wearable-smartwatch": "⌚",
    "aksesoris-gadget": "🔌",
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Belanja Berdasarkan Kategori
        </h2>

        <p className="mt-2 text-gray-500">
          Temukan produk sesuai kebutuhan kamu.
        </p>
      </div>

      {loading ? (
        <p className="rounded-2xl border border-gray-200 px-6 py-10 text-center text-gray-500">
          Memuat kategori...
        </p>
      ) : error ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center text-red-600">
          {error}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              name={category.name}
              slug={category.slug}
              icon={categoryIcons[category.slug] || "🛍️"}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default CategorySection;