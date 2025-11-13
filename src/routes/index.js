const express = require("express");
const router = express.Router();
const { login, register } = require("../controllers/user");
const { createResume, getResumes, getResumeDetailById, updateResume } = require("../controllers/resume");
router.post("/user/login", login);
router.post("/user/register", register);
router.post("/resume/create", createResume);
router.get("/resume/get", getResumes);
router.get("/resumeDetail/get/:id", getResumeDetailById);
router.put("/resume/update/:id", updateResume);


module.exports = router;