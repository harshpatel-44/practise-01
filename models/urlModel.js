import mongoose, { Schema } from "mongoose";

const URLSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
    },
    redirectURL: {
      type: String,
      required: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref:"users",
      required: true,
    },
    visitHistory: [
      {
        timeStamp: {
          type: String,
        },
      },
    ],
  },
  { timestamps: true },
);

const URLSData = mongoose.model("urlsdata", URLSchema);

export default URLSData;
