import CategoryCard from "./CategoryCard";

function CategorySection() {
  const categories = [
    { name: "Elektronik", icon: "📱" },
    { name: "Fashion", icon: "👕" },
    { name: "Gaming", icon: "🎮" },
    { name: "Sepatu", icon: "👟" },
    { name: "Smartphone", icon: "📱" },
    { name: "Laptop", icon: "💻" },
    { name: "Aksesoris", icon: "🎧" },
  ];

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

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {categories.map((category) => (
          <CategoryCard
            key={category.name}
            name={category.name}
            icon={category.icon}
          />
        ))}
      </div>
    </section>
  );
}

export default CategorySection;