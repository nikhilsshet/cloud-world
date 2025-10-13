import axios from "axios";

const API_URL = "http://localhost:8081/api/user";

// export const registerUser = async (userData) => {
//   try {
//     const response = await axios.post(`${API_URL}/register`, userData);
//     return response.data;
//   } catch (error) {
//     if (error.response && error.response.data) {
//       throw new Error(error.response.data.error || "Registration failed");
//     } else {
//       throw new Error("Network error");
//     }
//   }
// };

// export const loginUser = async (email, password) => {
//   try {
//     const response = await axios.post(`${API_URL}/login`, { email, password });
//     return response.data;
//   } catch (error) {
//     if (error.response && error.response.data) {
//       throw new Error(error.response.data.error || "Login failed");
//     } else {
//       throw new Error("Network error");
//     }
//   }
// };

const USER_BASE_URL =
  process.env.REACT_APP_USER_SERVICE_URL || "http://localhost:8081/api/user";

export const registerUser = (data) =>
  axios.post(`${USER_BASE_URL}/register`, data);
export const loginUser = (data) => axios.post(`${USER_BASE_URL}/login`, data);
export const getProfile = (token) =>
  axios.get(`${USER_BASE_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
