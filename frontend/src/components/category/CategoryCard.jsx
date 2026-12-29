import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CategoryCard({ name, slug, image }) {
  const navigate = useNavigate();
  const [imageFailed, setImageFailed] = useState(false);

  const handleClick = () => {
    navigate(`/product?category=${encodeURIComponent(slug || name)}`);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Lihat produk kategori ${name}`}
      className="group flex w-full min-w-0 cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
    >
      <div className="mb-4 aspect-[1.25/1] w-full overflow-hidden bg-editorial-paper sm:aspect-[1.35/1]">
        {image && !imageFailed ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-contain p-3 transition-transform duration-600 group-hover:scale-105 sm:p-5"
          />
        ) : (
          <div aria-hidden="true" className="flex h-full items-center justify-center font-display text-5xl text-forest-ink/45">
            {name?.slice(0, 1)}
          </div>
        )}
      </div>
      <h3 className="max-w-full truncate font-display text-lg text-text-primary transition-colors group-hover:text-accent-hover sm:text-xl">
        {name}
      </h3>
    </button>
  );
}

export default CategoryCard;
