import mongoose from "mongoose";
import Movies from "../models/moviesModel.js";

export const handleGetAllMovies = async (req, res) => {
  const { userRole, id } = req?.userData;
  const isAdmin = userRole === "ADMIN";
  const findObj = !isAdmin ? { createdBy: id } : {};
  const allMovies = await Movies.find(findObj);
  return res.json(allMovies);
};

export const handleGetMovie = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).send("Given id is not valid");
  }

  const { userRole, id } = req?.userData;
  const isAdmin = userRole === "ADMIN";
  const findObj = {
    _id: req.params.id,
    ...(!isAdmin ? { createdBy: id } : {}),
  };
  const selectedMovie = await Movies.findOne(findObj);
  if (!selectedMovie) {
    return res.status(404).json({ error: "Movie not found" });
  } else {
    return res.json(selectedMovie);
  }
};

export const handleUpdateMovie = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).send("Given id is not valid");
  }
  const newMovie = req.body;
  const { userRole, id } = req?.userData;
  const isAdmin = userRole === "ADMIN";
  const findObj = {
    _id: req.params.id,
    ...(!isAdmin ? { createdBy: id } : {}),
  };
  try {
    const updatedMovie = await Movies.findOneAndUpdate(
      findObj,
      { ...newMovie },
      { new: true },
    );
    console.log(updatedMovie);
    if (!updatedMovie) return res.status(400).end("Movie not found");
    return res.json(updatedMovie);
  } catch (err) {
    console.error(err);
  }
  return res.status(500).send("Server error");
};

export const handleDeleteMovies = async (req, res) => {
  try {
    const { userRole, id } = req?.userData;
    const isAdmin = userRole === "ADMIN";
    const findObj = {
      _id: req.params.id,
      ...(!isAdmin ? { createdBy: id } : {}),
    };
    const deleteSatus = await Movies.findOneAndDelete(findObj);
    if (!deleteSatus) return res.status(400).end("Movie not found");
    return res.send("Movie deleted successfully");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
};

export const handleCreateMovie = async (req, res) => {
  const newMovie = req.body;
  const newMovieData = await Movies.create({
    ...newMovie,
    createdBy: req?.userData?.id,
  });

  console.log(newMovieData);
  return res.status(201).send(newMovieData);
};
