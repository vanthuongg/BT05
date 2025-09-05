const {
  createUserService,
  loginService,
  getUserService,
} = require("../services/userService");


const getHomepage = async (req, res) => {
    return res.render('index.ejs');
}

/**
 * Đăng ký user
 */
const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const data = await createUserService(name, email, password);
    return res.status(200).json(data);
  } catch (error) {
    console.error("createUser error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Có lỗi xảy ra khi đăng ký",
    });
  }
};

/**
 * Đăng nhập user
 */
const handleLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await loginService(email, password);
    return res.status(200).json(data);
  } catch (error) {
    console.error("handleLogin error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Có lỗi xảy ra khi đăng nhập",
    });
  }
};

/**
 * Lấy danh sách user
 */
const getUser = async (req, res) => {
  try {
    const data = await getUserService();
    return res.status(200).json(data);
  } catch (error) {
    console.error("getUser error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Có lỗi xảy ra khi lấy danh sách user",
    });
  }
};

/**
 * Lấy thông tin account hiện tại
 * (middleware auth sẽ gán user vào req.user)
 */
const getAccount = async (req, res) => {
  try {
    return res.status(200).json({
      EC: 0,
      EM: "Lấy thông tin account thành công",
      data: req.user,
    });
  } catch (error) {
    console.error("getAccount error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Có lỗi xảy ra khi lấy account",
    });
  }
};

module.exports = {
  getHomepage,
  createUser,
  handleLogin,
  getUser,
  getAccount,
};
