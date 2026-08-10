function CategoryCard({ name, icon }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 sahdow-sm  transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl">
        {icon}
      </div>

      <h3 className="font-medium text-gray-900">{name}</h3>
    </div>
  );
}

export default CategoryCard;
