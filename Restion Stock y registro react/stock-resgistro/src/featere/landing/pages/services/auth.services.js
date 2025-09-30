import axios from "axios";

const API_URL = "http://localhost:3000/api";

export const authServices = {
  // LOGIN
  login: async (credentials) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, credentials);
      return res.data; 
    } catch (error) {
      console.error("Error en login:", error.response?.data || error.message);
      return { success: false, error: error.response?.data };
    }
  },

  // REGISTER 
  register: async (data) => {
    try {
      const res = await axios.post(`${API_URL}/auth/register`, data);
      return res.data;
    } catch (error) {
      console.error("Error en register:", error.response?.data || error.message);
      return { success: false, error: error.response?.data };
    }
  },
};
