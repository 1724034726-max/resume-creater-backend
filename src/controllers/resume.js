const db = require("../models/index");
const User = db.User;
const Resume = db.Resume;

exports.createResume = async (req, res) => {
    try {
        const { title, content } = req.body;
        console.log(req.body, req.auth);
        const { id: userId } = req.auth;
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const newResume = await Resume.create({
            userId, title, content
        });
        return res.status(200).json(newResume);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


exports.updateResume = async (req, res) => {
    try {
        const { id, title, content } = req.body;
        const resume = await Resume.findByPk(id);
        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }
        await resume.update({ title, content });
        return res.status(200).json(resume);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

exports.getResumes = async (req, res) => {
    try {
        console.log(req.body, req.auth);
        const { id: userId } = req.auth;
        const user = await User.findByPk(userId);
        const resumes = await Resume.findAll({ where: { userId } });
        return res.status(200).json(resumes);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}



exports.getResumeDetailById = async (req, res) => {
    try {
        const { id } = req.params;
        const resume = await Resume.findByPk(id);
        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }
        return res.status(200).json(resume);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
