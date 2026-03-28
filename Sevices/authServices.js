import jwt from "jsonwebtoken";
const jwtSecretKey = "itsasecret@123";

export const generateToken = ({ id, email, userRole }) => {
  const token = jwt.sign({ id, email, userRole }, jwtSecretKey);
  return token;
};

export const verifyToken = (token) => {
  const verifiedUserData = jwt.verify(token, jwtSecretKey);
  return verifiedUserData;
};
