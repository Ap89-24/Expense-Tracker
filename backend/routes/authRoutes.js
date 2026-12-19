const express = require("express");
const { protect } = require("../middlewares/authMiddleware")

const {
    registerUser,
    loginUser,
    getUserInfo,
} = require("../controllers/authController");
const upload = require("../middlewares/uploadmiddleware");

const router = express.Router();

router.post("/register" , registerUser);

router.post("/login" , loginUser);

router.get("/getUser" , protect , getUserInfo);

router.post("/upload-image", (req, res) => {
    upload.single("image")(req, res, (err) => {
        if (err) {
            return res.status(400).json({ message: err.message || "Image upload failed" });
        }
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }
        const base64 = req.file.buffer.toString("base64");
        const imageUrl = `data:${req.file.mimetype};base64,${base64}`;
        res.status(200).json({ imageUrl });
    });
});

module.exports = router;