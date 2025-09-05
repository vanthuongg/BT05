const express = require("express");
const auth = require("../middleware/auth");
const delay = require("../middleware/delay");
const {
  getHomepage,
  createUser,
  handleLogin,
  getUser,
  getAccount,
} = require("../controllers/userController");


const { getProducts, createProduct } = require("../controllers/productController");
const { getCategories, createCategory } = require("../controllers/categoryController");

const routerAPI = express.Router();

// Áp dụng auth middleware cho tất cả các route dưới
routerAPI.use(auth);

// Test route
routerAPI.get("/", getHomepage);

// Auth routes
routerAPI.post("/register", createUser);
routerAPI.post("/login", handleLogin);

// User routes
routerAPI.get("/user", getUser);
routerAPI.get("/account", delay, getAccount);

// Product routes 
routerAPI.get("/products", getProducts);
routerAPI.post("/products/create", createProduct);

// Category routes
routerAPI.get("/categories", getCategories);
routerAPI.post("/categories/create", createCategory);

module.exports = routerAPI;
