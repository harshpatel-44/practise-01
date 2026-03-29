import mongoose, { Schema } from "mongoose";

const MovieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    genres: { type: String, required: false },
    release_date: { type: Date, required: true },
    rating: { type: Number, required: true },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    moviePoster: {
      type: String,
    },
  },
  { timestamps: true },
);

const Movies = mongoose.model("movies", MovieSchema);

export default Movies;
