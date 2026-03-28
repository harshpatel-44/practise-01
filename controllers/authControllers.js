import Users from "../models/usersModel.js";
import bcrypt from "bcrypt";
import { generateToken } from "../Sevices/authServices.js";

export const handleSignUp = async (req, res) => {
  const { userName, email, password, userRole } = req?.body;

  if (!email?.trim() || !password?.trim() || !userName?.trim()) {
    return res
      .status(400)
      .status(
        (!email?.trim() ? "Email " : "") +
          (!password?.trim() ? "Password " : "") +
          (!userName?.trim() ? "User Name " : "") +
          "Fields are not valid.",
      );
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    email,
    userName,
    password: hashedPassword,
    userRole: ["ADMIN", "USER"]?.includes(userRole) ? userRole : "USER",
  };
  const updatedUserData = await Users.create(newUser);
  if (!updatedUserData) res.end("Something went wrong");

  return res.status(201).json(updatedUserData);
};

export const handleLogin = async (req, res) => {
  const { email, password } = req?.body;
  if (!email?.trim() || !password?.trim()) {
    return res
      .status(400)
      .status(
        (!email?.trim() ? "Email " : "") +
          (!password?.trim() ? "Password " : "") +
          "Fields are empty",
      );
  }

  const userData = await Users.findOne({
    email,
  });

  if (!userData?.email) return res.status(404).send("User Not found");

  const isPassMatch = await bcrypt.compare(password, userData?.password);

  if (!isPassMatch) return res.status(400).end("Password is wrong.");

  const userJwtToken = generateToken({
    id: userData?._id,
    email: userData?.email,
    userRole: userData?.userRole,
  });

  return res.json({
    email: userData.email,
    accessToken: userJwtToken,
    userName: userData.userName,
    id: userData._id,
    userRole: userData.userRole,
  });
};

export const handleGetUserData = async (req, res) => {
  const userDetails = await Users.findOne({ email: req?.userData?.email });

  if (!userDetails) return res.status(404).end("User has been removed");

  return res.json(userDetails);
};
