import api from "./api";

export const getProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data.data;
  } catch (error) {
    console.error("Gagal mengambil data produk:", error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Gagal mengambil detail produk:", error);
    throw error;
  }
};

export const createProduct = async (productData) => {
  const response = await api.post("/admin/products", productData);
  return response.data.data;
};

export const updateProduct = async (id, productData) => {
  const response = await api.put(`/admin/products/${id}`, productData);
  return response.data.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/admin/products/${id}`);
  return response.data;
};
