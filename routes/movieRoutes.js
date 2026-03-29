import express from "express";
import {
  handleCreateMovie,
  handleDeleteMovies,
  handleGetAllMovies,
  handleGetMovie,
  handleUpdateMovie,
} from "../controllers/moviesControllers.js";
import uploadFile from "../middlewares/uploadMiddleware.js";

const moviesRouter = express.Router();

moviesRouter.get("/", handleGetAllMovies);

moviesRouter.post("/create", uploadFile.single("moviePoster"), handleCreateMovie);

moviesRouter
  .route("/:id")
  .get(handleGetMovie)
  .put(uploadFile.single("moviePoster"), handleUpdateMovie)
  .delete(handleDeleteMovies);

export default moviesRouter;
