import { ArrowUpRight, CircleDollarSign, Package, ShoppingCart, Users } from "lucide-react";

const statistics = [
  {
    label: "Total Pendapatan",
    value: "Rp 24.850.000",
    change: "+12,5%",
    icon: CircleDollarSign,
    tone: "bg-blue-50 text-[#2563EB]",
  },
  {
    label: "Total Pesanan",
    value: "248",
    change: "+8,2%",
    icon: ShoppingCart,
    tone: "bg-violet-50 text-violet-600",
  },
  {
    label: "Produk Aktif",
    value: "86",
    change: "+4 produk",
    icon: Package,
    tone: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Total Pengguna",
    value: "1.284",
    change: "+18,4%",
    icon: Users,
    tone: "bg-amber-50 text-amber-600",
  },
];

const recentOrders = [
  { id: "MS-10248", customer: "Anisa Rahma", total: "Rp 1.899.000", status: "Diproses" },
  { id: "MS-10247", customer: "Budi Santoso", total: "Rp 4.299.000", status: "Menunggu Konfirmasi" },
  { id: "MS-10246", customer: "Citra Lestari", total: "Rp 599.000", status: "Selesai" },
  { id: "MS-10245", customer: "Dimas Pratama", total: "Rp 14.999.000", status: "Dikirim" },
];

const statusStyles = {
  Diproses: "bg-blue-50 text-blue-700",
  "Menunggu Konfirmasi": "bg-amber-50 text-amber-700",
  Selesai: "bg-emerald-50 text-emerald-700",
  Dikirim: "bg-violet-50 text-violet-700",
};

function AdminPlaceholder() {
  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#2563EB]">Overview</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Selamat datang kembali, Admin
          </h2>
          <p className="mt-2 text-slate-500">
            Pantau perkembangan toko dari satu tempat.
          </p>
        </div>
        <span className="w-fit rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700">
          Data contoh untuk preview UI
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map(({ label, value, change, icon: Icon, tone }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className={`rounded-xl p-3 ${tone}`}>
                <Icon size={21} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <ArrowUpRight size={14} />
                {change}
              </span>
            </div>
            <p className="mt-5 text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h3 className="font-bold text-slate-900">Pesanan Terbaru</h3>
            <p className="mt-1 text-sm text-slate-500">
              Ringkasan pesanan contoh untuk preview dashboard.
            </p>
          </div>
          <span className="text-sm font-medium text-[#2563EB]">Data dummy</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Nomor Pesanan</th>
                <th className="px-6 py-4 font-semibold">Pelanggan</th>
                <th className="px-6 py-4 font-semibold">Total</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentOrders.map((order) => (
                <tr key={order.id} className="text-slate-700">
                  <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900">
                    {order.id}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">{order.customer}</td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium">
                    {order.total}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default AdminPlaceholder;
