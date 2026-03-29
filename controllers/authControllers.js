import Users from "../models/usersModel.js";
import bcrypt from "bcrypt";
import { generateToken } from "../Sevices/authServices.js";
import { publicAssetUrl } from "../utils/publicAssetUrl.js";
import { ROLES } from "../utils/rbac.js";
const bcryptRounds = Number(process.env.BCRYPT_ROUNDS) || 12;

export const handleSignUp = async (req, res) => {
  try {
    const { userName, email, password } = req?.body || {};
    const { filename } = req?.file || {};
    
    if (!email?.trim() || !password?.trim() || !userName?.trim()) {
      return res.status(400).json({
        error:
          "UserName, Email, and Password fields are required and must not be empty.",
      });
    }

    const existingUser = await Users.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ error: "User with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, bcryptRounds);
    const newUser = {
      email,
      userName,
      password: hashedPassword,
      profileImage: filename ? `uploads/${filename}` : "",
      // Never allow self-signup as ADMIN (prevents privilege escalation).
      userRole: ROLES.USER,
    };

    const updatedUserData = await Users.create(newUser);
    if (!updatedUserData) {
      return res
        .status(500)
        .json({ error: "Something went wrong during user creation" });
    }

    const { password: _, ...userWithoutPassword } = updatedUserData.toObject();

    return res.status(201).json({
      ...userWithoutPassword,
      profileImage: userWithoutPassword?.profileImage || "",
      profileImageUrl: publicAssetUrl(
        req,
        userWithoutPassword?.profileImage,
      ),
    });
  } catch (error) {
    console.error("Error signing up:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleLogin = async (req, res) => {
  try {
    const { email, password } = req?.body || {};

    if (!email?.trim() || !password?.trim()) {
      return res
        .status(400)
        .json({ error: "Email and Password fields cannot be empty" });
    }

    const userData = await Users.findOne({ email });

    if (!userData || !userData.email) {
      return res.status(404).json({ error: "User not found" });
    }

    const isPassMatch = await bcrypt.compare(password, userData.password);

    if (!isPassMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const userJwtToken = generateToken({
      id: userData._id,
      email: userData.email,
      userRole: userData.userRole,
    });

    return res.json({
      email: userData.email,
      accessToken: userJwtToken,
      userName: userData.userName,
      id: userData._id,
      userRole: userData.userRole,
      profileImage: userData?.profileImage || "",
      profileImageUrl: publicAssetUrl(req, userData?.profileImage),
    });
  } catch (error) {
    console.error("Error logging in:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleGetUserData = async (req, res) => {
  try {
    const userDetails = await Users.findOne({ email: req?.userData?.email });

    if (!userDetails) {
      return res
        .status(404)
        .json({ error: "User not found or has been removed" });
    }

    const { password: _, ...userWithoutPassword } = userDetails.toObject();

    return res.json({
      ...userWithoutPassword,
      profileImage: userWithoutPassword?.profileImage || "",
      profileImageUrl: publicAssetUrl(
        req,
        userWithoutPassword?.profileImage,
      ),
    });
  } catch (error) {
    console.error("Error fetching user data:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
