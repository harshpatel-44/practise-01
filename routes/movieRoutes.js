import express from "express";
import {
  handleCreateMovie,
  handleDeleteMovies,
  handleGetAllMovies,
  handleGetMovie,
  handleUpdateMovie,
} from "../controllers/moviesControllers.js";

const moviesRouter = express.Router();

moviesRouter.get("/", handleGetAllMovies);

moviesRouter
  .route("/:id")
  .get(handleGetMovie)
  .put(handleUpdateMovie)
  .delete(handleDeleteMovies);

moviesRouter.post("/create", handleCreateMovie);

export default moviesRouter;
