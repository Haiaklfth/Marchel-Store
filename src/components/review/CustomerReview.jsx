import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Andi Pratama",
    role: "Pembeli Terverifikasi",
    review:
      "Barangnya sesuai deskripsi dan pengirimannya cepat banget. Packaging juga aman.",
    rating: 5,
  },
  {
    name: "Nadia Putri",
    role: "Pembeli Terverifikasi",
    review:
      "Suka banget belanja di Marchel Store. Harganya cukup bersaing dan produknya lengkap.",
    rating: 5,
  },
  {
    name: "Rizky Maulana",
    role: "Pembeli Terverifikasi",
    review:
      "Proses checkout gampang, barang sampai dengan kondisi bagus. Bakal belanja lagi.",
    rating: 4,
  },
];

function CustomerReview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold mb-2">
            Apa Kata Mereka?
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Pengalaman Belanja Pelanggan
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Kepuasan pelanggan adalah prioritas kami. Lihat pengalaman
            mereka setelah berbelanja di Marchel Store.
          </p>
        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-lg transition duration-300"
            >

              {/* Quote */}
              <div className="flex justify-between items-start mb-5">
                <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Quote
                    size={20}
                    className="text-blue-600"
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
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-relaxed">
                "{review.review}"
              </p>

              {/* User */}
              <div className="flex items-center gap-3 mt-7 pt-5 border-t border-gray-100">

                <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                  {review.name.charAt(0)}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {review.name}
                  </h3>

                  <p className="text-sm text-gray-400">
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