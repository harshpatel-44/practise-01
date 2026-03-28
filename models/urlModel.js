import mongoose from "mongoose";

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
      type: String,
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
