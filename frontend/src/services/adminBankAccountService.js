import api from "./api";

export async function getAdminBankAccounts() {
  const response = await api.get("/admin/bank-accounts");
  return response.data.data;
}

export async function createAdminBankAccount(payload) {
  const response = await api.post("/admin/bank-accounts", payload);
  return response.data.data;
}

export async function updateAdminBankAccount(id, payload) {
  const response = await api.patch(`/admin/bank-accounts/${id}`, payload);
  return response.data.data;
}

export async function deactivateAdminBankAccount(id) {
  const response = await api.delete(`/admin/bank-accounts/${id}`);
  return response.data.data;
}
