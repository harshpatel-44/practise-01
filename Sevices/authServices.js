import jwt from "jsonwebtoken";

const jwtSecretKey = process.env.JWT_SECRET;
const expiresIn = process.env.JWT_EXPIRES_IN || "7d";

export const generateToken = ({ id, email, userRole }) => {
  return jwt.sign({ id, email, userRole }, jwtSecretKey, { expiresIn });
};

export const verifyToken = (token) => {
  return jwt.verify(token, jwtSecretKey);
};
