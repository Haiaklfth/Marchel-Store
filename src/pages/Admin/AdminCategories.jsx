import { useCallback, useEffect, useState } from "react";
import {
  Edit3,
  LoaderCircle,
  Plus,
  RefreshCw,
  Tags,
  X,
} from "lucide-react";
import { useToast } from "../../contexts/ToastContext";
import {
  createCategory,
  getAdminCategories,
  updateCategory,
} from "../../services/categoryService";

const emptyForm = {
  name: "",
  slug: "",
  isActive: true,
};

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function validateForm(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Nama kategori wajib diisi.";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
    errors.slug = "Slug harus berupa huruf kecil, angka, dan tanda hubung.";
  }
  return errors;
}

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [form, setForm] = useState(emptyForm);
  const [editingCategory, setEditingCategory] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { showToast } = useToast();

  const loadCategories = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      setCategories(await getAdminCategories());
    } catch (requestError) {
      console.error("Gagal memuat kategori admin:", requestError);
      setError(getErrorMessage(requestError, "Gagal memuat data kategori."));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(loadCategories, 0);
    return () => window.clearTimeout(timer);
  }, [loadCategories]);

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingCategory(null);
    setForm(emptyForm);
    setFormErrors({});
  };

  const openCreateForm = () => {
    setEditingCategory(null);
    setForm(emptyForm);
    setFormErrors({});
    setIsFormOpen(true);
  };

  const openEditForm = (category) => {
    setEditingCategory(category);
    setForm({
      name: category.name,
      slug: category.slug,
      isActive: category.isActive,
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
    setFormErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      setIsSaving(true);
      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim(),
        isActive: form.isActive,
      };
      const saved = editingCategory
        ? await updateCategory(editingCategory.id, payload)
        : await createCategory(payload);

      setCategories((previous) =>
        editingCategory
          ? previous.map((category) =>
              category.id === saved.id ? saved : category,
            )
          : [saved, ...previous],
      );
      showToast(
        editingCategory
          ? "Kategori berhasil diperbarui."
          : "Kategori berhasil dibuat.",
        "success",
      );
      closeForm();
    } catch (requestError) {
      console.error("Gagal menyimpan kategori admin:", requestError);
      showToast(getErrorMessage(requestError, "Gagal menyimpan kategori."), "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#2563EB]">Admin / Kategori</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Kategori
          </h2>
          <p className="mt-2 text-slate-500">
            Kelola kategori aktif dan nonaktif dari database.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={loadCategories}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw size={17} className={isLoading ? "animate-spin" : ""} />
            Muat ulang
          </button>
          <button
            type="button"
            onClick={openCreateForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Tambah Kategori
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <span>{error}</span>
          <button type="button" onClick={loadCategories} className="font-semibold underline">
            Coba lagi
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h3 className="font-bold text-slate-900">Daftar Kategori</h3>
            <p className="mt-1 text-sm text-slate-500">{categories.length} kategori dari database</p>
          </div>
          <Tags className="text-[#2563EB]" size={22} />
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-slate-500">
            <LoaderCircle className="animate-spin" size={20} />
            Memuat kategori...
          </div>
        ) : categories.length === 0 ? (
          <div className="px-6 py-16 text-center text-slate-500">
            Belum ada kategori di database.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Nama</th>
                  <th className="px-6 py-4 font-semibold">Slug</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Produk</th>
                  <th className="px-6 py-4 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {categories.map((category) => (
                  <tr key={category.id} className="text-slate-700">
                    <td className="px-6 py-4 font-semibold text-slate-900">{category.name}</td>
                    <td className="px-6 py-4 text-slate-500">{category.slug}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${category.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                        {category.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>
                    <td className="px-6 py-4">{category.productCount}</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => openEditForm(category)}
                        className="rounded-lg p-2 text-[#2563EB] hover:bg-blue-50"
                        aria-label={`Edit ${category.name}`}
                      >
                        <Edit3 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <h3 className="font-bold text-slate-900">
                  {editingCategory ? "Edit Kategori" : "Tambah Kategori"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Gunakan slug lowercase dengan tanda hubung.
                </p>
              </div>
              <button type="button" onClick={closeForm} disabled={isSaving} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Tutup form kategori">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
              <CategoryInput label="Nama kategori" name="name" value={form.name} onChange={handleChange} error={formErrors.name} />
              <CategoryInput label="Slug" name="slug" value={form.slug} onChange={handleChange} error={formErrors.slug} />
              <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-blue-500" />
                Kategori aktif
              </label>
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button type="button" onClick={closeForm} disabled={isSaving} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Batal
                </button>
                <button type="submit" disabled={isSaving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
                  {isSaving && <LoaderCircle className="animate-spin" size={17} />}
                  {isSaving ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

function CategoryInput({ error, label, name, onChange, value }) {
  return (
    <label className="block text-sm font-semibold text-slate-700">
      {label}
      <input
        name={name}
        value={value}
        onChange={onChange}
        className={`mt-2 w-full rounded-xl border px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 ${error ? "border-red-300" : "border-slate-200"}`}
      />
      {error && <span className="mt-1 block text-xs font-normal text-red-600">{error}</span>}
    </label>
  );
}

export default AdminCategories;
