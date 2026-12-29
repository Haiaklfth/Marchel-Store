import { useEffect, useState } from "react";
import {
  AlertCircle,
  Edit3,
  Image as ImageIcon,
  LoaderCircle,
  Package,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useToast } from "../../contexts/useToast";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../../services/productService";
import { getCategories } from "../../services/categoryService";
import { getProductImage } from "../../utils/productImage";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  oldPrice: "",
  discount: "0",
  stock: "0",
  image: "",
  categoryId: "",
};

function getApiError(error, fallback) {
  const status = error.response?.status;
  const messages = {
    401: "Sesi login tidak valid. Silakan login kembali.",
    403: "Kamu tidak memiliki akses admin untuk tindakan ini.",
    404: "Produk tidak ditemukan. Daftar produk akan dimuat ulang.",
    409: error.response?.data?.message || "Nama produk sudah digunakan.",
  };

  return messages[status] || error.response?.data?.message || fallback;
}

function normalizeProduct(product) {
  return {
    ...product,
    price: Number(product.price),
    oldPrice: product.oldPrice == null ? null : Number(product.oldPrice),
    discount: Number(product.discount ?? 0),
    stock: Number(product.stock ?? 0),
  };
}

function validateForm(form) {
  const errors = {};
  const price = Number(form.price);
  const oldPrice = form.oldPrice === "" ? null : Number(form.oldPrice);
  const discount = Number(form.discount);
  const stock = Number(form.stock);

  if (!form.name.trim()) errors.name = "Nama produk wajib diisi.";
  if (!form.description.trim()) errors.description = "Deskripsi wajib diisi.";
  if (!form.categoryId) errors.categoryId = "Kategori produk wajib dipilih.";
  if (!Number.isFinite(price) || price < 0) {
    errors.price = "Harga harus berupa angka valid dan tidak negatif.";
  }
  if (oldPrice !== null && (!Number.isFinite(oldPrice) || oldPrice < 0)) {
    errors.oldPrice = "Harga lama harus berupa angka valid.";
  }
  if (!Number.isInteger(discount) || discount < 0 || discount > 100) {
    errors.discount = "Diskon harus berupa bilangan bulat 0-100.";
  }
  if (!Number.isInteger(stock) || stock < 0) {
    errors.stock = "Stok harus berupa bilangan bulat minimal 0.";
  }

  return errors;
}

function toPayload(form) {
  return {
    name: form.name.trim(),
    description: form.description.trim(),
    price: Number(form.price),
    oldPrice: form.oldPrice === "" ? null : Number(form.oldPrice),
    discount: Number(form.discount),
    stock: Number(form.stock),
    image: form.image.trim() || null,
    categoryId: form.categoryId,
  };
}

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [form, setForm] = useState(emptyForm);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (!productToDelete) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isDeleting) {
        setProductToDelete(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [productToDelete, isDeleting]);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      setError("");
      const result = await getProducts();
      setProducts(result.map(normalizeProduct));
    } catch (requestError) {
      console.error("Gagal memuat produk admin:", requestError);
      setError(getApiError(requestError, "Gagal memuat daftar produk."));
    } finally {
      setIsLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      setIsCategoriesLoading(true);
      setCategoryError("");
      setCategories(await getCategories());
    } catch (requestError) {
      console.error("Gagal memuat kategori admin:", requestError);
      setCategoryError(
        getApiError(requestError, "Gagal memuat kategori produk."),
      );
    } finally {
      setIsCategoriesLoading(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadProducts();
      loadCategories();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
    setForm(emptyForm);
    setFormErrors({});
  };

  const openCreateForm = () => {
    setError("");
    setIsFormOpen(true);
    setForm(emptyForm);
    setFormErrors({});
    setEditingProduct(null);
  };

  const openEditForm = (product) => {
    setError("");
    setIsFormOpen(true);
    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      oldPrice: product.oldPrice ?? "",
      discount: product.discount ?? "0",
      stock: product.stock ?? "0",
      image: product.image || "",
      categoryId:
        product.categoryRef?.id ||
        product.categoryId ||
        categories.find((category) => category.name === product.category)?.id ||
        "",
    });
    setFormErrors({});
    setEditingProduct(product);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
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
      setError("");
      const payload = toPayload(form);

      if (editingProduct) {
        const updated = await updateProduct(editingProduct.id, payload);
        setProducts((previous) =>
          previous.map((product) =>
            product.id === editingProduct.id
              ? normalizeProduct(updated)
              : product,
          ),
        );
        showToast("Produk berhasil diperbarui.", "success");
      } else {
        const created = await createProduct(payload);
        setProducts((previous) => [normalizeProduct(created), ...previous]);
        showToast("Produk berhasil ditambahkan.", "success");
      }

      closeForm();
    } catch (requestError) {
      console.error("Gagal menyimpan produk:", requestError);
      showToast(getApiError(requestError, "Gagal menyimpan produk."), "error");
    } finally {
      setIsSaving(false);
    }
  };

  const openDeleteConfirmation = (product) => {
    setProductToDelete(product);
  };

  const closeDeleteConfirmation = () => {
    if (isDeleting) return;
    setProductToDelete(null);
  };

  const handleDelete = async () => {
    if (!productToDelete) return;

    try {
      setIsDeleting(true);
      await deleteProduct(productToDelete.id);
      setProducts((previous) =>
        previous.filter((item) => item.id !== productToDelete.id),
      );
      setProductToDelete(null);
      showToast("Produk berhasil dihapus.", "success");
    } catch (requestError) {
      console.error("Gagal menghapus produk:", requestError);
      showToast(getApiError(requestError, "Gagal menghapus produk."), "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#2563EB]">
            Admin / Produk
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Manajemen Produk
          </h2>
          <p className="mt-2 text-slate-500">
            Kelola katalog produk yang tampil di halaman customer.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Tambah Produk
        </button>
      </div>

      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h3 className="font-bold text-slate-900">Daftar Produk</h3>
            <p className="mt-1 text-sm text-slate-500">
              {products.length} produk dari database
            </p>
          </div>
          <Package className="text-[#2563EB]" size={22} />
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-slate-500">
            <LoaderCircle className="animate-spin" size={20} />
            Memuat produk...
          </div>
        ) : products.length === 0 ? (
          <div className="px-6 py-16 text-center text-slate-500">
            Belum ada produk di database.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Produk</th>
                  <th className="px-6 py-4 font-semibold">Kategori</th>
                  <th className="px-6 py-4 font-semibold">Harga</th>
                  <th className="px-6 py-4 font-semibold">Stok</th>
                  <th className="px-6 py-4 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((product) => (
                  <tr key={product.id} className="text-slate-700">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={getProductImage(product.name, product.image)}
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src =
                              "/images/products/placeholder.webp";
                          }}
                          alt={product.name}
                          loading="lazy"
                          className="h-14 w-14 rounded-xl bg-slate-50 object-contain p-2"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900">
                            {product.name}
                          </p>
                          <p className="max-w-xs truncate text-xs text-slate-500">
                            {product.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {product.categoryRef?.name || product.category || "-"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium">
                      Rp {product.price.toLocaleString("id-ID")}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={
                          product.stock === 0
                            ? "font-semibold text-red-600"
                            : "text-slate-700"
                        }
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditForm(product)}
                          className="rounded-lg p-2 text-[#2563EB] transition hover:bg-blue-50"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Edit3 size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={() => openDeleteConfirmation(product)}
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                          aria-label={`Hapus ${product.name}`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/50 p-4 sm:p-8">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <h3 className="font-bold text-slate-900">
                  {editingProduct ? "Edit Produk" : "Tambah Produk"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Isi informasi produk untuk katalog customer.
                </p>
              </div>
              <button
                type="button"
                onClick={closeForm}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Tutup form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label="Nama produk"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  error={formErrors.name}
                  required
                />
                <CategoryField
                  categories={categories}
                  disabled={
                    isCategoriesLoading ||
                    Boolean(categoryError) ||
                    categories.length === 0
                  }
                  isLoading={isCategoriesLoading}
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  error={formErrors.categoryId || categoryError}
                />
              </div>

              <FormField
                label="Deskripsi"
                name="description"
                value={form.description}
                onChange={handleChange}
                error={formErrors.description}
                required
                multiline
              />

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <FormField
                  label="Harga"
                  name="price"
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={handleChange}
                  error={formErrors.price}
                  required
                />
                <FormField
                  label="Harga lama"
                  name="oldPrice"
                  type="number"
                  min="0"
                  value={form.oldPrice}
                  onChange={handleChange}
                  error={formErrors.oldPrice}
                />
                <FormField
                  label="Diskon (%)"
                  name="discount"
                  type="number"
                  min="0"
                  max="100"
                  value={form.discount}
                  onChange={handleChange}
                  error={formErrors.discount}
                />
                <FormField
                  label="Stok"
                  name="stock"
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={handleChange}
                  error={formErrors.stock}
                  required
                />
              </div>

              <FormField
                label="URL/path gambar"
                name="image"
                value={form.image}
                onChange={handleChange}
                error={formErrors.image}
                placeholder="/images/products/produk.webp"
              />

              {form.image && (
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <ImageIcon size={18} className="text-slate-500" />
                  <span className="truncate text-sm text-slate-600">
                    Preview akan menggunakan URL/path gambar produk.
                  </span>
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSaving && <LoaderCircle className="animate-spin" size={17} />}
                  {isSaving ? "Menyimpan..." : "Simpan Produk"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {productToDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteConfirmation();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-product-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="delete-product-title"
                  className="text-lg font-bold text-slate-900"
                >
                  Hapus produk?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Produk <strong>{productToDelete.name}</strong> akan dihapus
                  dari katalog. Tindakan ini tidak dapat dibatalkan.
                </p>
              </div>
              <button
                type="button"
                onClick={closeDeleteConfirmation}
                disabled={isDeleting}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Tutup konfirmasi hapus"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeDeleteConfirmation}
                disabled={isDeleting}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting && <LoaderCircle className="animate-spin" size={17} />}
                {isDeleting ? "Menghapus..." : "Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function FormField({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  multiline = false,
  required = false,
  ...props
}) {
  const className = `mt-2 w-full rounded-xl border px-3 py-2.5 text-sm text-slate-900 outline-none transition ${
    error
      ? "border-red-300 focus:border-red-500"
      : "border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
  }`;

  return (
    <label className="block text-sm font-semibold text-slate-700">
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
      {multiline ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          rows={4}
          className={className}
          {...props}
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className={className}
          {...props}
        />
      )}
      {error && (
        <span className="mt-1 block text-xs font-normal text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}

function CategoryField({
  categories,
  disabled,
  error,
  isLoading,
  name,
  onChange,
  value,
}) {
  const className = `admin-select ui-control mt-2 w-full rounded-xl border px-3 py-2.5 text-sm text-slate-900 outline-none transition ${
    error
      ? "border-red-300 focus:border-red-500"
      : "border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
  }`;

  let placeholder = "Pilih kategori";
  if (isLoading) placeholder = "Memuat kategori...";
  else if (categories.length === 0) placeholder = "Kategori tidak tersedia";

  return (
    <label className="block text-sm font-semibold text-slate-700">
      Kategori<span className="ml-1 text-red-500">*</span>
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={className}
      >
        <option value="">{placeholder}</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
      {error && (
        <span className="mt-1 block text-xs font-normal text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}

export default AdminProducts;
