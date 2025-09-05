const Product = require("../models/product");
const Category = require("../models/category");

// Lấy danh sách sản phẩm với phân trang
const getProducts = async (req, res) => {
  try {
    const { category, page = 1, limit = 6 } = req.query;
    const query = category ? { category } : {};

    const products = await Product.find(query)
      .populate({ path: "category", select: "name" })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    return res.status(200).json({
      products,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      total
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, category, price, image } = req.body;
    // Ensure category exists
    const categoryDoc = await Category.findById(category);
    if (!categoryDoc) {
      return res.status(400).json({ message: "Category không tồn tại" });
    }
    const newProduct = await Product.create({ name, category, price, image });
    return res.status(201).json(newProduct);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = { getProducts, createProduct };
