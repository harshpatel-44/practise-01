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

moviesRouter.post("/create", handleCreateMovie);

moviesRouter
  .route("/:id")
  .get(handleGetMovie)
  .put(handleUpdateMovie)
  .delete(handleDeleteMovies);

export default moviesRouter;
