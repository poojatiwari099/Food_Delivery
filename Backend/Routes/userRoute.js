import express from "express";
import { loginUser, registerUser, getUserProfile, updateProfilePicture, updateDetails, updateSettings, changePassword, forgotPassword, resetPassword } from "../Controllers/userController.js";
import authMiddleware from "../middleware/auth.js";
import multer from "multer";

const userRouter = express.Router();

// Multer configuration for profile picture
const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        return cb(null, `${Date.now()}${file.originalname}`)
    }
})
const upload = multer({ storage: storage })

userRouter.post("/login",loginUser);
userRouter.post("/register",registerUser);
userRouter.get("/profile", authMiddleware, getUserProfile);
userRouter.post("/update-image", authMiddleware, upload.single("image"), updateProfilePicture);
userRouter.post("/update", authMiddleware, updateDetails);
userRouter.put("/settings", authMiddleware, updateSettings);
userRouter.put("/change-password", authMiddleware, changePassword);
userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/reset-password/:token", resetPassword);

export default userRouter;