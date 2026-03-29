import express from "express";
import {
  handleGetUserData,
  handleLogin,
  handleSignUp,
} from "../controllers/authControllers.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import uploadFile from "../middlewares/uploadMiddleware.js";

const authRouter = express.Router();

authRouter.post("/signup", uploadFile.single("profileImage"), handleSignUp);

authRouter.post("/login", handleLogin);

authRouter.get("/user", authMiddleware, handleGetUserData);

export default authRouter;
