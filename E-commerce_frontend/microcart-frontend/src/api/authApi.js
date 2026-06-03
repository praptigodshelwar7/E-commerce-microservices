import axios from "axios";

const AUTH_URL = "http://localhost:8086/api/auth";

export const login = (data) => axios.post(`${AUTH_URL}/login`, data);
export const register = (data) => axios.post(`${AUTH_URL}/register`, data);