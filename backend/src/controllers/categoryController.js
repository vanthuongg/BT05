const Category = require("../models/category");

const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({}).sort({ name: 1 });
    return res.status(200).json(categories);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Tên danh mục không hợp lệ" });
    }
    const existed = await Category.findOne({ name: name.trim() });
    if (existed) {
      return res.status(409).json({ message: "Danh mục đã tồn tại" });
    }
    const category = await Category.create({ name: name.trim() });
    return res.status(201).json(category);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getCategories,
  createCategory,
};



