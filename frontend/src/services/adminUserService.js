import api from "./api";

export async function getAdminUsers() {
  const response = await api.get("/admin/users");
  return response.data.data;
}

export async function deleteAdminUser(id) {
  const response = await api.delete(`/admin/users/${id}`);
  return response.data;
}

export async function updateAdminUserRole(id, role) {
  const response = await api.patch(`/admin/users/${id}/role`, { role });
  return response.data.data;
}
