import axios from "axios";

const API_BASE_URL2 = "http://localhost:8080/api/otp";
const API_BASE_URL = "http://localhost:8080/api/auth";
const API_BASE_URL3 = "http://localhost:8080/api/malls";
const API_BASE_URL4 = "http://localhost:8080/api/foods";
const API_BASE_URL5 = "http://localhost:8080/api/orders";

export const registerUser = async (userData) => {
  return await axios.post(`${API_BASE_URL}/register`, userData);
};

export const sendOtpToEmail = async (email) => {
  return await axios.get(`${API_BASE_URL2}/send/${email}`);
};

export const verifyOtp = async (email, otp) => {
  return await axios.get(`${API_BASE_URL2}/verify/${email}/${otp}`);
};

export const loginUser = async (credentials) => {
  return await axios.post(`${API_BASE_URL}/login`, credentials);
};

export const fetchMalls = async () => {
  return await axios.get(`${API_BASE_URL3}/list`);
};

export const addMall = async (mallData) => {
  return await axios.post(`${API_BASE_URL3}/add`, mallData);
};

export const updateMall = async (id, data) => {
  return await axios.put(`${API_BASE_URL3}/update/${id}`, data);
};

export const deleteMallById = async (id) => {
  return await axios.delete(`${API_BASE_URL3}/delete/${id}`);
};

export const fetchFoodsByMall = async (mallId) => {
  return await axios.get(`${API_BASE_URL4}/byMall/${mallId}`);
};

export const addFood = async (foodData) => {
  return await axios.post(`${API_BASE_URL4}/add`, foodData);
};

export const updateFood = async (id, data) => {
  return await axios.put(`${API_BASE_URL4}/update/${id}`, data);
};

export const deleteFood = async (id) => {
  return await axios.delete(`${API_BASE_URL4}/delete/${id}`);
};

export const sendOrder = async (order) => {
  return await axios.post(`${API_BASE_URL5}/addOrder`, order);
};

export const sendCart = async (cartItmes) => {
  return await axios.post(`${API_BASE_URL5}/addCart`, cartItmes);
};

export const fetchOrdersByUser = async (uId) => {
  return await axios.get(`${API_BASE_URL5}/user/${uId}`);
};


