import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../../contexts/authContext";
import { LoaderCircle, RefreshCw, Save, Search, Trash2, X } from "lucide-react";
import { useToast } from "../../contexts/useToast";
import {
  deleteAdminUser,
  getAdminUsers,
  updateAdminUserRole,
} from "../../services/adminUserService";

function formatDate(value) {
  return new Date(value).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [userToDelete, setUserToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleChanges, setRoleChanges] = useState({});
  const [savingRoleUserId, setSavingRoleUserId] = useState(null);
  const { user: currentUser } = useAuth();
  const { showToast } = useToast();

  const loadUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      setUsers(await getAdminUsers());
      setRoleChanges({});
    } catch (requestError) {
      console.error("Gagal memuat pengguna admin:", requestError);
      setError(
        requestError.response?.data?.message ||
          "Gagal memuat data pengguna. Silakan coba lagi.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleRoleChange = (userId, role) => {
    setRoleChanges((previous) => ({
      ...previous,
      [userId]: role,
    }));
  };

  const handleSaveRole = async (user) => {
    const nextRole = roleChanges[user.id];

    if (
      !nextRole ||
      nextRole === user.role ||
      user.id === currentUser?.id ||
      savingRoleUserId
    ) {
      return;
    }

    try {
      setSavingRoleUserId(user.id);
      const updatedUser = await updateAdminUserRole(user.id, nextRole);
      setUsers((previous) =>
        previous.map((item) =>
          item.id === updatedUser.id ? { ...item, ...updatedUser } : item,
        ),
      );
      setRoleChanges((previous) => {
        const next = { ...previous };
        delete next[user.id];
        return next;
      });
      showToast("Role pengguna berhasil diperbarui.", "success");
    } catch (requestError) {
      console.error("Gagal memperbarui role pengguna:", requestError);
      setRoleChanges((previous) => {
        const next = { ...previous };
        delete next[user.id];
        return next;
      });
      showToast(
        requestError.response?.data?.message ||
          "Gagal memperbarui role pengguna.",
        "error",
      );
    } finally {
      setSavingRoleUserId(null);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(loadUsers, 0);
    return () => window.clearTimeout(timer);
  }, [loadUsers]);

  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return users;
    return users.filter((user) =>
      [user.name, user.email, user.role].some((value) =>
        value.toLowerCase().includes(keyword),
      ),
    );
  }, [search, users]);

  const openDeleteConfirmation = (user) => {
    setUserToDelete(user);
  };

  const closeDeleteConfirmation = () => {
    if (!isDeleting) setUserToDelete(null);
  };

  const handleDelete = async () => {
    if (!userToDelete) return;

    try {
      setIsDeleting(true);
      await deleteAdminUser(userToDelete.id);
      setUsers((previous) =>
        previous.filter((item) => item.id !== userToDelete.id),
      );
      setUserToDelete(null);
      showToast("Pengguna berhasil dihapus.", "success");
    } catch (requestError) {
      console.error("Gagal menghapus pengguna admin:", requestError);
      showToast(
        requestError.response?.data?.message || "Gagal menghapus pengguna.",
        "error",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#2563EB]">Admin / Pengguna</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Pengguna
          </h2>
          <p className="mt-2 text-slate-500">Daftar pengguna yang tersimpan di database.</p>
        </div>
        <button
          type="button"
          onClick={loadUsers}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw size={17} className={isLoading ? "animate-spin" : ""} />
          Muat ulang
        </button>
      </div>

      {error && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <span>{error}</span>
          <button type="button" onClick={loadUsers} className="font-semibold underline">
            Coba lagi
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h3 className="font-bold text-slate-900">Daftar Pengguna</h3>
            <p className="mt-1 text-sm text-slate-500">{filteredUsers.length} pengguna ditampilkan</p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nama, email, atau role"
              aria-label="Cari pengguna"
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
            />
          </label>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-slate-500">
            <LoaderCircle className="animate-spin" size={20} />
            Memuat pengguna...
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="px-6 py-16 text-center text-slate-500">
            {users.length === 0 ? "Belum ada pengguna di database." : "Tidak ada pengguna yang cocok dengan pencarian."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Nama</th>
                  <th className="px-6 py-4 font-semibold">Email</th>
                  <th className="px-6 py-4 font-semibold">Role</th>
                  <th className="px-6 py-4 font-semibold">Tanggal Pendaftaran</th>
                  <th className="px-6 py-4 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="text-slate-700">
                    <td className="px-6 py-4 font-semibold text-slate-900">{user.name}</td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={roleChanges[user.id] ?? user.role}
                          onChange={(event) =>
                            handleRoleChange(user.id, event.target.value)
                          }
                          disabled={
                            user.id === currentUser?.id ||
                            savingRoleUserId !== null
                          }
                          aria-label={`Role ${user.name}`}
                          title={
                            user.id === currentUser?.id
                              ? "Role akun yang sedang digunakan tidak dapat diubah"
                              : "Pilih role pengguna"
                          }
                          className="admin-select ui-control rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-70"
                        >
                          <option value="CUSTOMER">CUSTOMER</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleSaveRole(user)}
                          disabled={
                            user.id === currentUser?.id ||
                            !roleChanges[user.id] ||
                            roleChanges[user.id] === user.role ||
                            savingRoleUserId !== null
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {savingRoleUserId === user.id ? (
                            <LoaderCircle className="animate-spin" size={14} />
                          ) : (
                            <Save size={14} />
                          )}
                          {savingRoleUserId === user.id ? "Menyimpan..." : "Simpan"}
                        </button>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">{formatDate(user.createdAt)}</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => openDeleteConfirmation(user)}
                        disabled={
                          user.id === currentUser?.id || user.role === "ADMIN"
                        }
                        title={
                          user.id === currentUser?.id
                            ? "Akun yang sedang digunakan tidak dapat dihapus"
                            : user.role === "ADMIN"
                              ? "Akun ADMIN tidak dapat dihapus"
                              : "Hapus pengguna"
                        }
                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                        aria-label={`Hapus ${user.name}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {userToDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDeleteConfirmation();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-user-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="delete-user-title" className="text-lg font-bold text-slate-900">
                  Hapus pengguna?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Akun <strong>{userToDelete.name}</strong> ({userToDelete.email})
                  akan dihapus jika tidak memiliki relasi transaksi atau cart.
                </p>
              </div>
              <button
                type="button"
                onClick={closeDeleteConfirmation}
                disabled={isDeleting}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
                aria-label="Tutup konfirmasi hapus pengguna"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeDeleteConfirmation}
                disabled={isDeleting}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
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

export default AdminUsers;
