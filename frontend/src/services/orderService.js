import api from "./api";

export async function createOrder(payload) {
  const response = await api.post("/orders", payload);
  return response.data.data;
}

export async function getOrders() {
  const response = await api.get("/orders");
  return response.data.data;
}

export async function getOrderById(orderId) {
  const response = await api.get(`/orders/${encodeURIComponent(orderId)}`);
  return response.data.data;
}
