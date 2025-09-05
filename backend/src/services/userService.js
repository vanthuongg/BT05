require("dotenv").config();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const saltRounds = 10;

/**
 * Tạo user mới
 */
const createUserService = async (name, email, password) => {
  try {

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return {
        EC: 1,
        EM: "Email đã tồn tại, vui lòng chọn email khác!",
      };
    } 

    const hashPassword = await bcrypt.hash(password, saltRounds);


    const newUser = await User.create({
      name,
      email,
      password: hashPassword,
      role: "User",
    });

    return {
      EC: 0,
      EM: "Tạo user thành công",
      data: {
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    };
  } catch (error) {
    console.error("createUserService error:", error);
    return {
      EC: -1,
      EM: "Có lỗi xảy ra khi tạo user",
    };
  }
};

/**
 * Đăng nhập user
 */

const loginService = async (email, password) => {
  try {
    // 1. Tìm user theo email
    const user = await User.findOne({ email });
    if (!user) {
      return {
        EC: 1,
        EM: "Email/Password không hợp lệ",
      };
    }

    // 2. So sánh mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return {
        EC: 2,
        EM: "Email/Password không hợp lệ",
      };
    }

    // 3. Tạo payload JWT
    const payload = {
      email: user.email,
      name: user.name,
      role: user.role,
    };

    // 4. Kiểm tra JWT_SECRET
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in .env file");
    }

    // 5. Ký token
    const access_token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || "1h",
    });

    // 6. Trả về kết quả
    return {
      EC: 0,
      EM: "Đăng nhập thành công",
      access_token,
      user: {
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  } catch (error) {
    console.error("loginService error:", error.message);
    return {
      EC: -1,
      EM: "Có lỗi xảy ra khi đăng nhập",
    };
  }
};


/**
 * Lấy danh sách user (ẩn mật khẩu)
 */
const getUserService = async () => {
  try {
    const users = await User.find({}).select("-password");
    return {
      EC: 0,
      EM: "Lấy danh sách user thành công",
      data: users,
    };
  } catch (error) {
    console.error("getUserService error:", error);
    return {
      EC: -1,
      EM: "Có lỗi xảy ra khi lấy danh sách user",
    };
  }
};

module.exports = {
  createUserService,
  loginService,
  getUserService,
};
