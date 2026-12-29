import { useEffect, useState } from "react";
import CategoryCard from "./CategoryCard";
import { getCategories } from "../../services/categoryService";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const categoryImages = {
  "smartphone-tablet": "/images/products/iphone-15-pro.webp",
  "laptop-komputer": "/images/products/macbook-air-m2.webp",
  "audio-headphone": "/images/products/sony-wh1000xm5.webp",
  gaming: "/images/products/playstation-5-controller.webp",
  "wearable-smartwatch": "/images/products/apple-watch-series-9.webp",
  "aksesoris-gadget": "/images/products/wireless-earbuds.webp",
};

function CategorySection() {
  const [revealRef, revealClassName] = useScrollReveal();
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
        if (active) setError("Kategori belum dapat dimuat.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section ref={revealRef} className={`${revealClassName} mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24`}>
      <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">Jelajahi berdasarkan minat</p>
          <h2 className="font-display text-3xl font-normal tracking-tight text-text-primary sm:text-4xl">Belanja Berdasarkan Kategori</h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-text-secondary">Temukan produk sesuai kebutuhan kamu.</p>
      </div>

      {loading ? (
        <p className="border-y border-midnight-border px-6 py-10 text-center text-text-secondary">Memuat kategori...</p>
      ) : error ? (
        <p className="border-y border-red-400/30 px-6 py-10 text-center text-red-300" role="alert">{error}</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6 lg:gap-x-8">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              name={category.name}
              slug={category.slug}
              image={categoryImages[category.slug]}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default CategorySection;
