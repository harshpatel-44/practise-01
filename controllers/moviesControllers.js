import mongoose from "mongoose";
import Movies from "../models/moviesModel.js";
import { getScopedQuery } from "../utils/rbac.js";

export const handleGetAllMovies = async (req, res) => {
  try {
    const findObj = getScopedQuery(req.userData);
    
    const allMovies = await Movies.find(findObj);
    return res.json(allMovies);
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
    
    return res.json(selectedMovie);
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
    
    const newMovie = req.body;
    const findObj = getScopedQuery(req.userData, { _id: req.params.id });

    const updatedMovie = await Movies.findOneAndUpdate(
      findObj,
      { ...newMovie },
      { new: true, runValidators: true }
    );
    
    if (!updatedMovie) {
      return res.status(404).json({ error: "Movie not found or unauthorized to update" });
    }
    
    return res.json(updatedMovie);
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
    const newMovie = req.body;
    const { id: userId } = req?.userData || {};
    
    const newMovieData = await Movies.create({
      ...newMovie,
      createdBy: userId,
    });

    return res.status(201).json(newMovieData);
  } catch (error) {
    console.error("Error creating movie:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
