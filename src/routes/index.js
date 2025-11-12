const express = require("express");
const router = express.Router();
const { login, register } = require("../controllers/user");
router.post("/user/login", login);
router.post("/user/register", register);
module.exports = router;