import { verifyToken } from "../Sevices/authServices.js";

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req?.headers?.["authorization"];
    const token = authHeader?.split("Bearer ")?.[1];

    if (!token) {
      return res.status(401).json({ error: "Token is not provided" });
    }

    const verifiedUserData = verifyToken(token);

    if (!verifiedUserData) {
      return res.status(401).json({ error: "Unauthorized access" });
    }
    
    req.userData = verifiedUserData;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    // Specifically handle jwt expires or other common verify errors if verify throwing
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

export default authMiddleware;
