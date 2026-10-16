import { ArrowRight, Tag } from "lucide-react";
import { useNavigate } from "react-router-dom";

function PromoBanner() {
  const navigate = useNavigate();

  const handleViewPromo = () => {
    navigate("/product");
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-8 py-12 text-white md:px-14">

        {/* Decorative circles */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 right-32 h-72 w-72 rounded-full bg-white/10" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 flex items-center gap-2">
            <Tag size={22} />

            <span className="font-semibold">
              Promo Spesial Marchel Store
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            Belanja Sekarang,
            <br />
            Dapatkan Cashback Hingga
            <span className="text-blue-200"> Rp500.000!</span>
          </h2>

          <p className="mt-4 max-w-xl text-blue-100">
            Nikmati berbagai promo menarik untuk produk pilihan.
            Jangan sampai kelewatan kesempatan belanja dengan harga terbaik.
          </p>

          <button
            type="button"
            onClick={handleViewPromo}
            className="mt-7 flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Lihat Promo
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;