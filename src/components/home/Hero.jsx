import { ArrowDownRight, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BrandLogo from "../brand/BrandLogo";
import HeroImage from "./HeroImage";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative isolate min-h-[620px] overflow-hidden bg-secondary-background sm:min-h-[680px] lg:min-h-[min(78vh,780px)]" aria-labelledby="home-hero-title">
      <div className="absolute inset-y-0 right-0 w-full bg-editorial-paper sm:w-[62%] lg:w-[58%]">
        <HeroImage />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-secondary-background via-secondary-background/95 to-secondary-background/0 sm:via-secondary-background/90" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-16 sm:min-h-[680px] sm:px-8 lg:min-h-[min(78vh,780px)] lg:px-8">
        <div className="max-w-2xl">
          <BrandLogo size="md" className="mb-10" />
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-text-secondary sm:text-sm">
            Pilihan untuk keseharian
          </p>
          <h1 id="home-hero-title" className="max-w-[11ch] font-display text-5xl font-normal leading-[1.02] tracking-[-0.045em] text-text-primary sm:text-6xl lg:text-7xl">
            Hal baik dimulai dari pilihan yang tepat.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-text-secondary sm:text-lg">
            Temukan teknologi, perangkat, dan benda pilihan untuk cara hidup yang kamu jalani.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => navigate("/product")} className="inline-flex items-center gap-3 border-b border-accent-primary pb-2 text-sm font-semibold text-text-primary transition-colors hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary">
              Jelajahi koleksi <ArrowRight size={16} aria-hidden="true" />
            </button>
            <span className="text-sm text-text-secondary">Elektronik · gaya hidup · lainnya</span>
          </div>
          <div className="mt-14 hidden items-center gap-3 text-xs uppercase tracking-[0.18em] text-text-secondary sm:flex">
            <ArrowDownRight size={16} aria-hidden="true" />
            Temukan sesuatu yang baru
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-5 right-6 hidden text-xs uppercase tracking-[0.18em] text-forest-ink/70 sm:block lg:right-10">
        Marchel Store · Marketplace
      </div>
    </section>
  );
}

export default Hero;
