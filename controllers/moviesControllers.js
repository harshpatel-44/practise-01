import mongoose from "mongoose";
import Movies from "../models/moviesModel.js";
import { getScopedQuery } from "../utils/rbac.js";

export const handleGetAllMovies = async (req, res) => {
  try {
    const findObj = getScopedQuery(req.userData);
    
    const allMovies = await Movies.find(findObj);
    const moviesWithPoster = allMovies.map((movie) => {
      const movieObj = movie.toObject();
      return {
        ...movieObj,
        moviePoster: movieObj.moviePoster
          ? req.headers.host + "/" + movieObj.moviePoster
          : "",
      };
    });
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
    
    const selectedMovie = await Movies.findOne(findObj);

    if (!selectedMovie) {
      return res.status(404).json({ error: "Movie not found or unauthorized" });
    }

    const movieWithPoster = selectedMovie.toObject();
    movieWithPoster.moviePoster = movieWithPoster.moviePoster
      ? req.headers.host + "/" + movieWithPoster.moviePoster
      : "";

    return res.json(movieWithPoster);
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
    const { path } = req?.file || {};
    const findObj = getScopedQuery(req.userData, { _id: req.params.id });

    if (path) {
      newMovie.moviePoster = path;
    }

    const updatedMovie = await Movies.findOneAndUpdate(
      findObj,
      { ...newMovie },
      { new: true, runValidators: true }
    );

    if (!updatedMovie) {
      return res
        .status(404)
        .json({ error: "Movie not found or unauthorized to update" });
    }

    const movieWithPoster = updatedMovie.toObject();
    movieWithPoster.moviePoster = movieWithPoster.moviePoster
      ? req.headers.host + "/" + movieWithPoster.moviePoster
      : "";

    return res.json(movieWithPoster);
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
    const { path } = req?.file || {};

    const newMovieData = await Movies.create({
      ...newMovie,
      createdBy: userId,
      moviePoster: path || "",
    });

    const movieWithPoster = newMovieData.toObject();
    movieWithPoster.moviePoster = movieWithPoster.moviePoster
      ? req.headers.host + "/" + movieWithPoster.moviePoster
      : "";

    return res.status(201).json(movieWithPoster);
  } catch (error) {
    console.error("Error creating movie:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
