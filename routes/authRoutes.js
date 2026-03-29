import express from "express";
import rateLimit from "express-rate-limit";
import {
  handleGetUserData,
  handleLogin,
  handleSignUp,
} from "../controllers/authControllers.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import uploadFile from "../middlewares/uploadMiddleware.js";

const authRouter = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.AUTH_RATE_LIMIT_MAX) || 50,
  standardHeaders: true,
  legacyHeaders: false,
});

authRouter.post(
  "/signup",
  authLimiter,
  uploadFile.single("profileImage"),
  handleSignUp,
);

authRouter.post("/login", authLimiter, handleLogin);

authRouter.get("/user", authMiddleware, handleGetUserData);

export default authRouter;
