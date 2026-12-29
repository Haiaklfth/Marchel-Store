import { useCallback, useEffect, useState } from "react";
import { Building2, Edit3, LoaderCircle, Plus, RefreshCw, X } from "lucide-react";
import { useToast } from "../../contexts/useToast";
import {
  createAdminBankAccount,
  deactivateAdminBankAccount,
  getAdminBankAccounts,
  updateAdminBankAccount,
} from "../../services/adminBankAccountService";

const emptyForm = {
  bankName: "",
  accountHolder: "",
  accountNumber: "",
  isActive: false,
};

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function AdminBankAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [busyAccountId, setBusyAccountId] = useState(null);
  const [error, setError] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [form, setForm] = useState(emptyForm);
  const [editingAccount, setEditingAccount] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { showToast } = useToast();

  const loadAccounts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      setAccounts(await getAdminBankAccounts());
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Gagal memuat data rekening bank."));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(loadAccounts, 0);
    return () => window.clearTimeout(timer);
  }, [loadAccounts]);

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingAccount(null);
    setForm(emptyForm);
    setFormErrors({});
  };

  const openCreateForm = () => {
    setEditingAccount(null);
    setForm(emptyForm);
    setFormErrors({});
    setIsFormOpen(true);
  };

  const openEditForm = (account) => {
    setEditingAccount(account);
    setForm({
      bankName: account.bankName,
      accountHolder: account.accountHolder,
      accountNumber: account.accountNumber,
      isActive: account.isActive,
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setFormErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = {};
    if (!form.bankName.trim()) errors.bankName = "Nama bank wajib diisi.";
    if (!form.accountHolder.trim()) errors.accountHolder = "Nama pemilik rekening wajib diisi.";
    if (!form.accountNumber.trim()) errors.accountNumber = "Nomor rekening wajib diisi.";
    if (Object.keys(errors).length) {
      setFormErrors(errors);
      return;
    }

    const payload = {
      bankName: form.bankName.trim(),
      accountHolder: form.accountHolder.trim(),
      accountNumber: form.accountNumber.trim(),
    };

    try {
      setIsSaving(true);
      const saved = editingAccount
        ? await updateAdminBankAccount(editingAccount.id, payload)
        : await createAdminBankAccount({ ...payload, isActive: form.isActive });
      setAccounts((current) => editingAccount
        ? current.map((account) => account.id === saved.id ? saved : account)
        : [saved, ...current]);
      showToast(editingAccount ? "Rekening bank diperbarui." : "Rekening bank ditambahkan.", "success");
      closeForm();
    } catch (requestError) {
      showToast(getErrorMessage(requestError, "Gagal menyimpan rekening bank."), "error");
    } finally {
      setIsSaving(false);
    }
  };

  const changeActiveState = async (account) => {
    if (account.isActive && !window.confirm(
      `Nonaktifkan rekening ${account.bankName}? Snapshot pada pesanan lama tidak akan berubah.`,
    )) return;

    try {
      setBusyAccountId(account.id);
      const saved = account.isActive
        ? await deactivateAdminBankAccount(account.id)
        : await updateAdminBankAccount(account.id, { isActive: true });
      setAccounts((current) => current.map((item) => item.id === saved.id ? saved : item));
      showToast(account.isActive ? "Rekening bank dinonaktifkan." : "Rekening bank diaktifkan.", "success");
    } catch (requestError) {
      showToast(getErrorMessage(requestError, "Gagal mengubah status rekening."), "error");
    } finally {
      setBusyAccountId(null);
    }
  };

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#2563EB]">Admin / Pembayaran</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Rekening Bank</h2>
          <p className="mt-2 text-slate-500">Kelola rekening merchant untuk instruksi transfer manual.</p>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={loadAccounts} disabled={isLoading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60">
            <RefreshCw size={17} className={isLoading ? "animate-spin" : ""} /> Muat ulang
          </button>
          <button type="button" onClick={openCreateForm} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            <Plus size={18} /> Tambah rekening
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <span>{error}</span>
          <button type="button" onClick={loadAccounts} className="font-semibold underline">Coba lagi</button>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h3 className="font-bold text-slate-900">Daftar rekening merchant</h3>
            <p className="mt-1 text-sm text-slate-500">{accounts.length} rekening tersimpan</p>
          </div>
          <Building2 className="text-[#2563EB]" size={22} aria-hidden="true" />
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-slate-500"><LoaderCircle className="animate-spin" size={20} /> Memuat rekening...</div>
        ) : accounts.length === 0 ? (
          <div className="px-6 py-16 text-center text-slate-500">Belum ada rekening merchant. Tambahkan rekening resmi yang sudah diverifikasi.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr><th className="px-6 py-4 font-semibold">Bank</th><th className="px-6 py-4 font-semibold">Pemilik rekening</th><th className="px-6 py-4 font-semibold">Nomor rekening</th><th className="px-6 py-4 font-semibold">Status</th><th className="px-6 py-4 text-right font-semibold">Aksi</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {accounts.map((account) => (
                  <tr key={account.id} className="text-slate-700">
                    <td className="px-6 py-4 font-semibold text-slate-900">{account.bankName}</td>
                    <td className="px-6 py-4">{account.accountHolder}</td>
                    <td className="break-all px-6 py-4 font-mono">{account.accountNumber}</td>
                    <td className="px-6 py-4"><span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${account.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{account.isActive ? "Aktif" : "Nonaktif"}</span></td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <button type="button" onClick={() => openEditForm(account)} className="rounded-lg p-2 text-[#2563EB] hover:bg-blue-50" aria-label={`Edit rekening ${account.bankName}`}><Edit3 size={18} /></button>
                      <button type="button" onClick={() => changeActiveState(account)} disabled={busyAccountId === account.id} className={`ml-2 rounded-lg px-3 py-2 text-xs font-semibold disabled:opacity-50 ${account.isActive ? "text-red-700 hover:bg-red-50" : "text-emerald-700 hover:bg-emerald-50"}`}>
                        {busyAccountId === account.id ? "Menyimpan..." : account.isActive ? "Nonaktifkan" : "Aktifkan"}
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
          <section role="dialog" aria-modal="true" aria-labelledby="bank-account-form-title" className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <h3 id="bank-account-form-title" className="font-bold text-slate-900">{editingAccount ? "Edit rekening bank" : "Tambah rekening bank"}</h3>
                <p className="mt-1 text-sm text-slate-500">Masukkan detail rekening merchant yang resmi.</p>
              </div>
              <button type="button" onClick={closeForm} disabled={isSaving} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Tutup form rekening bank"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
              <BankAccountInput label="Nama bank" name="bankName" value={form.bankName} onChange={handleChange} error={formErrors.bankName} />
              <BankAccountInput label="Nama pemilik rekening" name="accountHolder" value={form.accountHolder} onChange={handleChange} error={formErrors.accountHolder} />
              <BankAccountInput label="Nomor rekening" name="accountNumber" value={form.accountNumber} onChange={handleChange} error={formErrors.accountNumber} inputMode="numeric" />
              {!editingAccount && <label className="flex items-center gap-3 text-sm font-semibold text-slate-700"><input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-blue-500" />Aktifkan setelah disimpan</label>}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button type="button" onClick={closeForm} disabled={isSaving} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
                <button type="submit" disabled={isSaving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">{isSaving && <LoaderCircle className="animate-spin" size={17} />}{isSaving ? "Menyimpan..." : "Simpan rekening"}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}

function BankAccountInput({ error, inputMode, label, name, onChange, value }) {
  const id = `bank-account-${name}`;
  const errorId = `${id}-error`;
  return (
    <label htmlFor={id} className="block text-sm font-semibold text-slate-700">
      {label}
      <input id={id} name={name} value={value} onChange={onChange} inputMode={inputMode} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} className={`mt-2 w-full rounded-xl border px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 ${error ? "border-red-300" : "border-slate-200"}`} />
      {error && <span id={errorId} className="mt-1 block text-xs font-normal text-red-600">{error}</span>}
    </label>
  );
}

export default AdminBankAccounts;
