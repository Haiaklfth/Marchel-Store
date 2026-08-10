import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    badge: "SALE 50%",
  },
  {
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    badge: "SALE 40%",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    badge: "SALE 35%",
  },
  {
    image:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1200&q=80",
    badge: "SALE 45%",
  },
];

function HeroImage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const slide = slides[currentSlide];

  return (
    <div className="relative w-full h-full overflow-hidden rounded-3xl">

      {/* Gambar */}
      <img
        src={slide.image}
        alt="Promo Marchel Store"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-600/20"></div>

      {/* Flash Sale */}
      <div className="absolute top-6 left-6 z-20">
        <span className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full font-medium">
          🔥 Flash Sale Aktif
        </span>
      </div>

      {/* Sale Badge */}
      <div className="absolute top-6 right-6 z-20">
        <span className="bg-red-500 text-white px-5 py-3 rounded-full font-bold shadow-lg">
          {slide.badge}
        </span>
      </div>

      {/* Tombol kiri */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg z-30"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Tombol kanan */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg z-30"
      >
        <ChevronRight size={22} />
      </button>

      {/* Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              currentSlide === index
                ? "w-8 bg-white"
                : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>

    </div>
  );
}

export default HeroImage;