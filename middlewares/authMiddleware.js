import { verifyToken } from "../Sevices/authServices.js";

const authMiddleware = (req, res, next) => {
  const token = req?.headers?.["authorization"]?.split("Bearer ")?.[1];
  if (!token) return res.status(401).end("Token is not provided");

  const verifiedUserData = verifyToken(token);

  if (!verifiedUserData) return res.status(401).end("Unauthorized access");
  req.userData = verifiedUserData;
  console.log(verifiedUserData);
  next();
};

export default authMiddleware;
