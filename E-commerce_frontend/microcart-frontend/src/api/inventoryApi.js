import axios from "./axiosInstance";

const API_URL = "http://localhost:8080/api/inventory";

export const getInventory = () => axios.get(API_URL);

export const createInventory = (inventory) => axios.post(API_URL, inventory);

export const increaseStock = (productId, quantity) =>
  axios.put(`${API_URL}/${productId}/increase?quantity=${quantity}`);

export const decreaseStock = (productId, quantity) =>
  axios.put(`${API_URL}/${productId}/decrease?quantity=${quantity}`);

export const deleteInventory = (id) => axios.delete(`${API_URL}/${id}`);