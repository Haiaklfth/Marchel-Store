import { Star, Quote } from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const reviews = [
  {
    name: "Andi Pratama",
    role: "Contoh konten — bukan ulasan terverifikasi",
    review:
      "Barangnya sesuai deskripsi dan pengirimannya cepat banget. Packaging juga aman.",
    rating: 5,
  },
  {
    name: "Nadia Putri",
    role: "Contoh konten — bukan ulasan terverifikasi",
    review:
      "Suka banget belanja di Marchel Store. Harganya cukup bersaing dan produknya lengkap.",
    rating: 5,
  },
  {
    name: "Rizky Maulana",
    role: "Contoh konten — bukan ulasan terverifikasi",
    review:
      "Proses checkout gampang, barang sampai dengan kondisi bagus. Bakal belanja lagi.",
    rating: 4,
  },
];

function CustomerReview() {
  const [revealRef, revealClassName] = useScrollReveal();
  return (
    <section ref={revealRef} className={`${revealClassName} bg-secondary-background py-16 sm:py-20`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Header */}
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
            Konten demonstrasi
          </p>

          <h2 className="font-display text-3xl font-normal tracking-tight text-text-primary sm:text-4xl">
            Contoh Tampilan Ulasan
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-6 text-text-secondary">
            Teks di bawah adalah contoh antarmuka, bukan ulasan pelanggan terverifikasi.
          </p>
        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 gap-0 border-y border-midnight-border md:grid-cols-3">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="border-b border-midnight-border px-5 py-7 last:border-b-0 md:border-b-0 md:border-r md:px-7 md:last:border-r-0"
            >

              {/* Quote */}
              <div className="flex justify-between items-start mb-5">
                <div className="flex h-10 w-10 items-center justify-center text-text-secondary">
                  <Quote
                    size={20}
                    className="text-text-secondary"
                  />
                </div>

                {/* Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={17}
                      className={
                        starIndex < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-midnight-border"
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Review */}
              <p className="font-display text-lg leading-7 text-text-primary">
                "{review.review}"
              </p>

              {/* User */}
              <div className="mt-7 flex items-center gap-3 border-t border-midnight-border pt-5">

                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-midnight-border font-display text-lg text-text-primary">
                  {review.name.charAt(0)}
                </div>

                <div>
                  <h3 className="text-sm font-medium text-text-primary">
                    {review.name}
                  </h3>

                  <p className="text-xs text-text-secondary">
                    {review.role}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default CustomerReview;
