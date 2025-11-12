const db = require("../models/index");
const jwt = require("jsonwebtoken");
const { secretKey } = require("../config/config");
const User = db.User;
exports.login = async (req, res) => {
  const { account, password } = req?.body ?? {};
  if (!account || !password) {
    return res.status(400).json({
      code: 400,
      message: "账号或密码不能为空",
    });
  }
  try {
    const user = await User.findOne({ where: { account } });
    if (!user) {
      return res.status(401).json({ code: 401, message: "用户不存在" });
    }
    if (user.password !== password) {
      return res.status(401).json({ code: 401, message: "密码错误" });
    }
    const tokenStr = jwt.sign({ id: user.dataValues.id }, secretKey, {
      expiresIn: "11130s",
    });
    res.status(200).json({
      code: 200,
      message: "登录成功！",
      token: tokenStr,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "登录失败",
      error: error.message,
    });
  }
};
exports.register = async (req, res) => {
  const { account, password } = req?.body ?? {};
  if (!account || !password) {
    return res.status(400).json({ code: 400, message: "账号或密码不能为空" });
  }
  try {
    const existed = await User.findOne({ where: { account } });
    if (existed) {
      return res.status(409).json({ code: 409, message: "账号已存在" });
    }
    const user = await User.create({ account, password });
    res.status(200).json({ code: 200, message: "注册成功！" });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ code: 500, message: "注册失败", error: error.message });
  }
};
