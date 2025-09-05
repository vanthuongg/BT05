import axios from './axios.customize';

// API tạo user mới (Register)
const createUserApi = (name, email, password) => {
  const URL_API = "/v1/api/register";
  const data = { name, email, password };
  return axios.post(URL_API, data);
};

// API login
const loginApi = (email, password) => {
  const URL_API = "/v1/api/login";
  const data = { email, password };
  return axios.post(URL_API, data);
};

// API lấy thông tin user
const getUserApi = () => {
  const URL_API = "/v1/api/user";
  return axios.get(URL_API);
};

const getProductsApi = (page = 1, limit = 6, category = "") => {
  const URL_API = `/v1/api/products?page=${page}&limit=${limit}&category=${category}`;
  return axios.get(URL_API);
};

const createProductApi = (name, category, price, image) => {
  const URL_API = "/v1/api/products/create";
  const data = { name, category, price, image };
  return axios.post(URL_API, data);
};

const getCategoriesApi = () => {
  const URL_API = "/v1/api/categories";
  return axios.get(URL_API);
};

const createCategoryApi = (name) => {
  const URL_API = "/v1/api/categories/create";
  const data = { name };
  return axios.post(URL_API, data);
};

export {
  createUserApi,
  loginApi,
  getUserApi,
  getProductsApi,
  createProductApi,
  getCategoriesApi,
  createCategoryApi
};
