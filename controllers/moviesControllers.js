import mongoose from "mongoose";
import Movies from "../models/moviesModel.js";
import { publicAssetUrl } from "../utils/publicAssetUrl.js";
import { getScopedQuery } from "../utils/rbac.js";

function withPosterUrls(req, movieObj) {
  const poster = movieObj.moviePoster || "";
  let createdBy = movieObj.createdBy;
  if (
    createdBy &&
    typeof createdBy === "object" &&
    Object.prototype.hasOwnProperty.call(createdBy, "profileImage")
  ) {
    const rel = createdBy.profileImage || "";
    createdBy = {
      ...createdBy,
      profileImage: rel,
      profileImageUrl: publicAssetUrl(req, rel),
    };
  }
  return {
    ...movieObj,
    createdBy,
    moviePoster: poster,
    moviePosterUrl: publicAssetUrl(req, poster),
  };
}

export const handleGetAllMovies = async (req, res) => {
  try {
    const findObj = getScopedQuery(req.userData);
    
    const allMovies = await Movies.find(findObj).populate("createdBy");
    const moviesWithPoster = allMovies.map((movie) =>
      withPosterUrls(req, movie.toObject()),
    );
    return res.json(moviesWithPoster);
  } catch (error) {
    console.error("Error fetching movies:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleGetMovie = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Given id is not valid" });
    }

    const findObj = getScopedQuery(req.userData, { _id: req.params.id });
    
    const selectedMovie = await Movies.findOne(findObj).populate("createdBy");

    if (!selectedMovie) {
      return res.status(404).json({ error: "Movie not found or unauthorized" });
    }

    return res.json(withPosterUrls(req, selectedMovie.toObject()));
  } catch (error) {
    console.error("Error fetching movie:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleUpdateMovie = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Given id is not valid" });
    }
    
    const newMovie = req?.body || {};
    const { filename } = req?.file || {};
    const findObj = getScopedQuery(req.userData, { _id: req.params.id });

    if (filename) {
      newMovie.moviePoster = `uploads/${filename}`;
    }

    const updatedMovie = await Movies.findOneAndUpdate(
      findObj,
      { ...newMovie },
      { new: true, runValidators: true }
    ).populate("createdBy");

    if (!updatedMovie) {
      return res
        .status(404)
        .json({ error: "Movie not found or unauthorized to update" });
    }

    return res.json(withPosterUrls(req, updatedMovie.toObject()));
  } catch (error) {
    console.error("Error updating movie:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleDeleteMovies = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Given id is not valid" });
    }

    const findObj = getScopedQuery(req.userData, { _id: req.params.id });
    
    const deleteStatus = await Movies.findOneAndDelete(findObj);
    
    if (!deleteStatus) {
      return res.status(404).json({ error: "Movie not found or unauthorized to delete" });
    }
    
    return res.json({ message: "Movie deleted successfully" });
  } catch (error) {
    console.error("Error deleting movie:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const handleCreateMovie = async (req, res) => {
  try {
    const newMovie = req?.body || {};
    const { id: userId } = req?.userData || {};
    const { filename } = req?.file || {};

    const newMovieData = await Movies.create({
      ...newMovie,
      createdBy: userId,
      moviePoster: filename ? `uploads/${filename}` : "",
    });
    await newMovieData.populate("createdBy");

    return res
      .status(201)
      .json(withPosterUrls(req, newMovieData.toObject()));
  } catch (error) {
    console.error("Error creating movie:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
