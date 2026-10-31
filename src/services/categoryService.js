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
