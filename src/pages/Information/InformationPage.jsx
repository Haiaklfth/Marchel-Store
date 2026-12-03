import { Link, useParams } from "react-router-dom";
import { useState } from "react";

const blogArticles = [
  {
    slug: "panduan-memilih-produk-teknologi",
    category: "Panduan Belanja",
    title: "Panduan memilih produk teknologi sesuai kebutuhan",
    excerpt:
      "Artikel demonstrasi tentang cara membandingkan fitur, anggaran, dan kebutuhan sebelum membeli.",
    content: [
      "Artikel ini adalah konten demonstrasi dan belum mewakili artikel editorial resmi Marchel Store.",
      "Mulailah dengan menuliskan kebutuhan utama, frekuensi penggunaan, dan anggaran. Setelah itu, bandingkan spesifikasi yang benar-benar relevan, bukan hanya angka tertinggi.",
      "Simpan beberapa pilihan untuk dibandingkan kembali. Periksa deskripsi produk, ketersediaan stok, serta informasi pengiriman sebelum melanjutkan checkout.",
    ],
  },
  {
    slug: "tips-belanja-online-lebih-aman",
    category: "Keamanan",
    title: "Tips belanja online dengan lebih aman",
    excerpt:
      "Artikel demonstrasi tentang kebiasaan sederhana untuk menjaga akun dan transaksi.",
    content: [
      "Artikel ini adalah konten demonstrasi dan belum mewakili artikel editorial resmi Marchel Store.",
      "Gunakan password yang unik, jangan membagikan kode atau password kepada siapa pun, dan pastikan alamat situs yang dibuka sudah benar.",
      "Jika menemukan aktivitas yang mencurigakan, hentikan komunikasi tersebut dan laporkan melalui kanal bantuan resmi yang tersedia.",
    ],
  },
  {
    slug: "memahami-status-pesanan",
    category: "Pesanan",
    title: "Memahami status pesanan di Marchel Store",
    excerpt:
      "Artikel demonstrasi tentang arti status pesanan dari pembayaran hingga selesai.",
    content: [
      "Artikel ini adalah konten demonstrasi dan belum mewakili artikel editorial resmi Marchel Store.",
      "Status PENDING menunjukkan pesanan menunggu pembayaran. Setelah pembayaran dikonfirmasi, pesanan dapat berubah menjadi PAID atau PROCESSING sesuai proses internal.",
      "Status SHIPPED menunjukkan pesanan telah diproses untuk pengiriman, sedangkan COMPLETED menandakan pesanan telah selesai.",
    ],
  },
];

const pageContent = {
  about: {
    eyebrow: "Tentang Kami",
    title: "Tentang Marchel Store",
    intro:
      "Marchel Store adalah marketplace yang dirancang untuk membantu pelanggan menemukan produk pilihan melalui pengalaman belanja yang sederhana dan nyaman.",
    sections: [
      {
        title: "Visi",
        body: "Menjadi ruang belanja digital yang mudah digunakan, informatif, dan dapat dipercaya oleh pelanggan serta mitra usaha.",
      },
      {
        title: "Misi",
        body: "Menyajikan informasi produk dengan jelas, membantu proses belanja yang praktis, dan terus meningkatkan kualitas layanan berdasarkan kebutuhan pengguna.",
      },
      {
        title: "Nilai dan komitmen",
        body: "Kami mengutamakan kejelasan informasi, pengalaman pengguna yang baik, tanggung jawab dalam pengelolaan akun, serta komunikasi yang jujur. Pernyataan ini merupakan gambaran komitmen produk dan bukan klaim sertifikasi atau jaminan layanan tertentu.",
      },
    ],
  },
  careers: {
    eyebrow: "Tentang Kami",
    title: "Karir",
    intro:
      "Kami terbuka terhadap ketertarikan dari orang-orang yang ingin membantu membangun pengalaman marketplace yang lebih baik.",
    notice:
      "Belum ada lowongan resmi yang dipublikasikan di halaman ini. Jangan menganggap daftar posisi di bawah sebagai ketersediaan pekerjaan.",
    sections: [
      {
        title: "Bidang yang mungkin dibutuhkan",
        items: [
          "Pengembangan frontend dan backend",
          "Quality assurance dan pengujian produk",
          "Operasional marketplace dan dukungan pelanggan",
          "Konten, desain, dan pertumbuhan produk",
        ],
      },
      {
        title: "Cara menghubungi tim rekrutmen",
        body: "Informasi kontak rekrutmen resmi akan dicantumkan setelah kanalnya ditetapkan. Untuk saat ini, jangan mengirim dokumen pribadi atau pembayaran kepada pihak yang mengaku sebagai perekrut Marchel Store.",
      },
    ],
  },
  partners: {
    eyebrow: "Tentang Kami",
    title: "Partner",
    intro:
      "Marchel Store dapat menjadi ruang untuk mengeksplorasi kerja sama dengan pemilik produk, penyedia layanan, dan komunitas yang memiliki tujuan yang sejalan.",
    notice:
      "Belum ada daftar partner resmi yang dipublikasikan. Nama atau logo pihak ketiga tidak boleh dianggap sebagai bukti kerja sama.",
    sections: [
      {
        title: "Peluang kerja sama",
        body: "Bentuk kerja sama dapat dibahas berdasarkan kebutuhan, kesesuaian produk, kemampuan operasional, dan ketentuan yang disepakati bersama.",
      },
      {
        title: "Manfaat menjadi partner",
        body: "Partner dapat mengeksplorasi akses ke kanal marketplace, dukungan informasi produk, dan peluang pengembangan bersama. Detail manfaat harus dikonfirmasi dalam proposal atau perjanjian resmi.",
      },
      {
        title: "Pengajuan kerja sama",
        body: "Kanal pengajuan kerja sama resmi akan ditambahkan setelah tersedia. Jangan membagikan data sensitif atau melakukan pembayaran berdasarkan permintaan yang belum dapat diverifikasi.",
      },
    ],
  },
  help: {
    eyebrow: "Bantuan",
    title: "Pusat Bantuan",
    intro:
      "Temukan jawaban untuk pertanyaan umum tentang akun, produk, pesanan, dan penggunaan Marchel Store.",
    searchable: true,
    sections: [
      {
        title: "Akun dan akses",
        items: [
          "Bagaimana cara membuat akun?",
          "Bagaimana cara masuk dan keluar dari akun?",
          "Apa yang harus dilakukan jika sesi login bermasalah?",
        ],
      },
      {
        title: "Produk dan pesanan",
        items: [
          "Bagaimana mencari dan memfilter produk?",
          "Bagaimana melihat riwayat pesanan?",
          "Bagaimana memahami status pesanan?",
        ],
      },
      {
        title: "Keamanan",
        items: [
          "Jangan pernah membagikan password atau kode keamanan.",
          "Hubungi kanal resmi jika menemukan aktivitas mencurigakan.",
          "Kebijakan dan prosedur dapat berubah setelah ditinjau secara resmi.",
        ],
      },
    ],
  },
  shopping: {
    eyebrow: "Bantuan",
    title: "Cara Belanja",
    intro: "Ikuti langkah berikut untuk menggunakan alur belanja yang tersedia.",
    sections: [
      { title: "1. Pilih produk", body: "Gunakan halaman produk, pencarian, dan filter kategori untuk menemukan produk. Baca deskripsi, harga, stok, dan informasi kategori sebelum memilih." },
      { title: "2. Tambahkan ke keranjang", body: "Dari detail produk, tentukan jumlah yang diinginkan selama stok masih tersedia, kemudian tambahkan produk ke keranjang." },
      { title: "3. Checkout", body: "Periksa kembali isi keranjang, lengkapi data penerima, pilih pengiriman dan metode pembayaran yang tersedia, lalu kirim pesanan." },
      { title: "4. Selesaikan pembayaran", body: "Ikuti instruksi pembayaran yang ditampilkan. Jangan mengirim pembayaran ke rekening atau kanal yang tidak tercantum dalam instruksi resmi." },
    ],
  },
  shipping: {
    eyebrow: "Bantuan",
    title: "Pengiriman",
    intro:
      "Halaman ini menjelaskan gambaran umum proses pengiriman. Estimasi dan ketersediaan layanan bergantung pada informasi yang ditampilkan saat checkout.",
    sections: [
      { title: "Tahapan pesanan", body: "Pesanan dapat melalui status menunggu pembayaran, diproses, dikirim, hingga selesai. Status aktual dapat dilihat pada riwayat pesanan." },
      { title: "Estimasi", body: "Estimasi pengiriman ditampilkan berdasarkan opsi yang tersedia pada checkout. Marchel Store belum menyatakan kerja sama eksklusif dengan ekspedisi tertentu melalui halaman ini." },
      { title: "Jika ada kendala", body: "Simpan nomor pesanan dan informasi terkait, lalu gunakan kanal bantuan resmi ketika tersedia untuk meminta pemeriksaan." },
    ],
  },
  returns: {
    eyebrow: "Bantuan",
    title: "Pengembalian",
    intro:
      "Bagian ini adalah rancangan kebijakan dan perlu dikonfirmasi sebelum diberlakukan sebagai kebijakan resmi.",
    notice:
      "DRAFT — Prosedur, batas waktu, biaya, dan persyaratan pengembalian belum menjadi ketentuan resmi.",
    sections: [
      { title: "Pengajuan", body: "Rencana alurnya adalah pelanggan menyampaikan nomor pesanan, alasan pengembalian, dan bukti kondisi barang melalui kanal bantuan resmi." },
      { title: "Ketentuan barang", body: "Barang diharapkan dikembalikan dalam kondisi sesuai ketentuan yang nantinya ditetapkan, termasuk kelengkapan dan bukti pembelian." },
      { title: "Pemeriksaan dan penyelesaian", body: "Pengajuan akan diperiksa berdasarkan informasi dan bukti yang tersedia. Hasil penyelesaian, penggantian, atau pengembalian dana harus menunggu kebijakan resmi." },
    ],
  },
  privacy: {
    eyebrow: "Kebijakan",
    title: "Kebijakan Privasi",
    intro: "Dokumen ini adalah ringkasan informasi privasi dan perlu ditinjau sebelum dipublikasikan sebagai kebijakan hukum resmi.",
    notice: "DRAFT — Ringkasan ini bukan pengganti kebijakan privasi final atau nasihat hukum.",
    sections: [
      { title: "Data yang dikumpulkan", body: "Data dapat mencakup informasi akun seperti nama dan email, data transaksi, serta informasi teknis yang diperlukan untuk menjalankan aplikasi." },
      { title: "Penggunaan data", body: "Data digunakan untuk autentikasi, pemrosesan pesanan, penyediaan fitur, peningkatan layanan, dan penanganan masalah keamanan." },
      { title: "Perlindungan data", body: "Akses terhadap data perlu dibatasi sesuai kebutuhan operasional. Implementasi keamanan aktual harus ditinjau dan didokumentasikan sebelum kebijakan ini diberlakukan." },
      { title: "Cookie dan hak pengguna", body: "Aplikasi menggunakan cookie autentikasi untuk mempertahankan sesi. Pengguna perlu diberi informasi tentang hak akses, koreksi, penghapusan, dan pertanyaan terkait data sesuai kebijakan final." },
    ],
  },
  terms: {
    eyebrow: "Kebijakan",
    title: "Syarat & Ketentuan",
    intro: "Halaman ini merupakan draft struktur ketentuan penggunaan Marchel Store.",
    notice: "DRAFT — Ketentuan transaksi dan konsekuensi hukum harus ditinjau sebelum dipublikasikan.",
    sections: [
      { title: "Penggunaan platform", body: "Pengguna diharapkan menggunakan platform secara sah, memberikan informasi yang benar, dan menghormati hak pengguna lain." },
      { title: "Akun pengguna", body: "Pengguna bertanggung jawab menjaga kredensial akun dan aktivitas yang dilakukan melalui akunnya." },
      { title: "Transaksi", body: "Informasi produk, stok, harga, pembayaran, dan pengiriman harus merujuk pada informasi yang ditampilkan saat transaksi." },
      { title: "Pembatasan penggunaan", body: "Dilarang menyalahgunakan platform, mencoba mengakses data tanpa izin, mengganggu layanan, atau melakukan aktivitas penipuan." },
    ],
  },
  security: {
    eyebrow: "Kebijakan",
    title: "Keamanan",
    intro: "Gunakan panduan berikut untuk membantu menjaga keamanan akun dan aktivitas belanja.",
    sections: [
      { title: "Keamanan akun", body: "Gunakan password unik, jangan membagikan kredensial, dan keluarkan akun dari perangkat yang tidak lagi digunakan." },
      { title: "Waspada penipuan", body: "Marchel Store tidak meminta password atau pembayaran melalui kanal yang tidak tercantum dalam alur resmi. Periksa kembali alamat situs dan detail transaksi." },
      { title: "Melaporkan masalah", body: "Kanal pelaporan keamanan resmi akan dicantumkan setelah tersedia. Simpan bukti kejadian dan jangan menyertakan password atau token saat melapor." },
      { title: "Catatan implementasi", body: "Halaman ini tidak menyatakan adanya sertifikasi, audit keamanan, atau fitur keamanan tambahan yang belum diverifikasi." },
    ],
  },
  userTerms: {
    eyebrow: "Kebijakan",
    title: "Ketentuan Pengguna",
    intro: "Ringkasan prinsip penggunaan akun dan layanan Marchel Store.",
    sections: [
      { title: "Hak customer", body: "Customer berhak memperoleh informasi produk dan status pesanan sesuai data yang tersedia pada platform." },
      { title: "Kewajiban customer", body: "Customer wajib memberikan data yang benar, menjaga akun, dan menggunakan layanan secara bertanggung jawab." },
      { title: "Larangan penyalahgunaan", body: "Dilarang menggunakan akun orang lain, memanipulasi transaksi, mengganggu sistem, atau mengirimkan konten yang melanggar hukum." },
      { title: "Ketentuan layanan", body: "Ketentuan final mengenai transaksi, pengembalian, dan penyelesaian sengketa perlu ditinjau sebelum diberlakukan secara resmi." },
    ],
  },
};

function PageShell({ eyebrow, title, intro, notice, children }) {
  return (
    <section className="bg-gray-50 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <nav className="mb-8 text-sm text-gray-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-blue-600">Beranda</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">{title}</span>
        </nav>
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">{intro}</p>
          {notice && <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">{notice}</div>}
          <div className="mt-10 space-y-8">{children}</div>
        </div>
      </div>
    </section>
  );
}

function ContentSection({ section }) {
  return (
    <article>
      <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
      {section.body && <p className="mt-3 leading-7 text-gray-600">{section.body}</p>}
      {section.items && (
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-gray-600">
          {section.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
    </article>
  );
}

function HelpPage({ content }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const sections = content.sections
    .map((section) => ({ ...section, items: section.items?.filter((item) => item.toLowerCase().includes(normalizedQuery)) }))
    .filter((section) => !normalizedQuery || section.items?.length);

  return (
    <PageShell {...content}>
      <label className="block">
        <span className="text-sm font-semibold text-gray-700">Cari pertanyaan</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Contoh: pesanan" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
      </label>
      {sections.length ? sections.map((section) => <ContentSection key={section.title} section={section} />) : <p className="text-gray-600">Pertanyaan tidak ditemukan.</p>}
    </PageShell>
  );
}

function InformationPage({ pageKey }) {
  const content = pageContent[pageKey];
  if (content.searchable) return <HelpPage content={content} />;
  return <PageShell {...content}>{content.sections.map((section) => <ContentSection key={section.title} section={section} />)}</PageShell>;
}

function BlogPage() {
  return (
    <PageShell eyebrow="Tentang Kami" title="Blog" intro="Baca artikel demonstrasi seputar belanja, keamanan akun, dan pengelolaan pesanan.">
      <div className="grid gap-5 md:grid-cols-3">
        {blogArticles.map((article) => (
          <article key={article.slug} className="rounded-2xl border border-gray-200 p-5">
            <p className="text-sm font-semibold text-blue-600">{article.category}</p>
            <h2 className="mt-2 text-lg font-bold text-gray-900">{article.title}</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">{article.excerpt}</p>
            <Link to={`/blog/${article.slug}`} className="mt-5 inline-flex font-semibold text-blue-600 hover:text-blue-700">Baca artikel →</Link>
          </article>
        ))}
      </div>
    </PageShell>
  );
}

function BlogDetailPage() {
  const { slug } = useParams();
  const article = blogArticles.find((item) => item.slug === slug);
  if (!article) {
    return (
      <PageShell
        eyebrow="Blog"
        title="Artikel Tidak Ditemukan"
        intro="Artikel yang kamu cari tidak tersedia atau slug-nya sudah berubah."
      >
        <Link
          to="/blog"
          className="inline-flex rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Kembali ke Blog
        </Link>
      </PageShell>
    );
  }
  return (
    <PageShell eyebrow={`Blog / ${article.category}`} title={article.title} intro={article.excerpt}>
      <div className="space-y-5">
        {article.content.map((paragraph) => <p key={paragraph} className="leading-8 text-gray-600">{paragraph}</p>)}
      </div>
      <Link to="/blog" className="inline-flex font-semibold text-blue-600 hover:text-blue-700">← Kembali ke Blog</Link>
    </PageShell>
  );
}

export { BlogDetailPage, BlogPage };
export default InformationPage;
