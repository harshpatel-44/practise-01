import jwt from "jsonwebtoken";

const jwtSecretKey = process.env.JWT_SECRET;
const expiresIn = "7d";

export const generateToken = ({ id, email, userRole }) => {
  return jwt.sign({ id, email, userRole }, jwtSecretKey, { expiresIn });
};

export const verifyToken = (token) => {
  return jwt.verify(token, jwtSecretKey);
};
