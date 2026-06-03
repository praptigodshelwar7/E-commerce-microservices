import axios from "./axiosInstance";

const PRODUCT_URL = "http://localhost:8080/api/products";

export const getCustomerProducts = () => axios.get(PRODUCT_URL);