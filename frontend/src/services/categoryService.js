import api from "./api";

export const getCategories = async () => {
  try {
    const response = await api.get("/categories");
    return response.data.data;
  } catch (error) {
    console.error("Gagal mengambil data kategori:", error);
    throw error;
  }
};

export const getAdminCategories = async () => {
  const response = await api.get("/admin/categories");
  return response.data.data;
};

export const createCategory = async (categoryData) => {
  const response = await api.post("/admin/categories", categoryData);
  return response.data.data;
};

export const updateCategory = async (id, categoryData) => {
  const response = await api.put(`/admin/categories/${id}`, categoryData);
  return response.data.data;
};
