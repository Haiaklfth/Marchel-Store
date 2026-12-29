import { ArrowRight, Compass } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "../../hooks/useScrollReveal";

function PromoBanner() {
  const [revealRef, revealClassName] = useScrollReveal();
  const navigate = useNavigate();

  return (
    <section ref={revealRef} className={`${revealClassName} mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10`}>
      <div className="flex flex-col gap-7 rounded-3xl border border-midnight-border bg-card-surface p-6 sm:p-9 md:flex-row md:items-center md:justify-between md:px-12">
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3 text-sm font-medium text-text-secondary">
            <span className="flex size-10 items-center justify-center rounded-xl bg-elevated-panel text-accent-primary">
              <Compass size={19} aria-hidden="true" />
            </span>
            Katalog Marchel Store
          </div>
          <h2 className="text-2xl font-semibold leading-tight text-text-primary sm:text-3xl">
            Temukan pilihan baru untuk keseharianmu.
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-text-secondary">
            Telusuri koleksi gadget, elektronik, fashion, dan lifestyle.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/product")}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-midnight-border px-5 py-3 font-medium text-text-primary transition duration-300 hover:border-accent-primary hover:bg-elevated-panel active:scale-[.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
        >
          Jelajahi Produk
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export default PromoBanner;
