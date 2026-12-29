import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, PackageOpen } from "lucide-react";

const slides = [
  {
    image: "/images/products/iphone-15-pro.webp",
    badge: "Gadget",
  },
  {
    image: "/images/products/macbook-air-m2.webp",
    badge: "Komputasi",
  },
  {
    image: "/images/products/nike-air-jordan.webp",
    badge: "Lifestyle",
  },
  {
    image: "/images/products/sony-wh1000xm5.webp",
    badge: "Audio",
  },
];

function HeroSlideImage({ slide }) {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <div role="img" aria-label={`Gambar produk ${slide.badge} tidak tersedia`} className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-editorial-paper text-forest-ink/65">
        <PackageOpen size={40} strokeWidth={1.4} aria-hidden="true" />
        <span className="text-sm font-medium">Koleksi {slide.badge}</span>
      </div>
    );
  }

  return (
    <img
      src={slide.image}
      alt={`Pilihan produk kategori ${slide.badge} di Marchel Store`}
      onError={() => setHasFailed(true)}
      loading="eager"
      className="hero-slide-enter absolute inset-0 h-full w-full bg-[var(--color-image-backdrop)] object-contain p-5 sm:p-8"
    />
  );
}

function HeroImage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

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
    <div className="relative h-full min-h-[340px] w-full overflow-hidden bg-editorial-paper sm:min-h-[500px]">

      <HeroSlideImage key={slide.image} slide={slide} />

      {/* Kategori produk */}
      <div className="absolute top-6 right-6 z-20">
        <span className="rounded-full border border-[var(--color-midnight-border)] bg-[var(--color-elevated-panel)]/95 px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] shadow-panel">
          {slide.badge}
        </span>
      </div>

      {/* Tombol kiri */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Gambar sebelumnya"
        className="absolute left-4 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/40 bg-secondary-background/35 p-3 text-text-primary shadow-sm backdrop-blur-sm transition-[background-color,border-color,scale] duration-200 ease-out hover:border-white/60 hover:bg-secondary-background/55 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <ChevronLeft size={22} aria-hidden="true" />
      </button>

      {/* Tombol kanan */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Gambar berikutnya"
        className="absolute right-4 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/40 bg-secondary-background/35 p-3 text-text-primary shadow-sm backdrop-blur-sm transition-[background-color,border-color,scale] duration-200 ease-out hover:border-white/60 hover:bg-secondary-background/55 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <ChevronRight size={22} aria-hidden="true" />
      </button>

      {/* Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {slides.map((_, index) => (
          <button
            type="button"
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Tampilkan gambar ${index + 1}: ${slides[index].badge}`}
            aria-current={currentSlide === index ? "true" : undefined}
            className={`h-2 rounded-full transition-all ${
              currentSlide === index
              ? "w-8 bg-forest-ink"
                : "w-2 bg-forest-ink/35"
            }`}
          />
        ))}
      </div>

    </div>
  );
}

export default HeroImage;
