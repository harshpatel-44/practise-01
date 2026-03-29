import mongoose from "mongoose";
import { ROLES } from "../utils/rbac.js";

const UsersSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      unique: true,
      required: true,
    },
    profileImage: {
      type: String,
    },
    userName: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    userRole: {
      type: String,
      required: true,
      enum: Object.values(ROLES),
      default: ROLES.USER,
    },
  },
  { timestamps: true },
);

const Users = mongoose.model("users", UsersSchema);

export default Users;
