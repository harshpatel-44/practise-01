import express from "express";
import {
  handleGenerateShortUrl,
  handleGetURL,
  handleGetURLAnalytics,
} from "../controllers/urlControllers.js";

const urlRouter = express.Router();

urlRouter.post("/", handleGenerateShortUrl);

urlRouter.get("/:id", handleGetURL);

urlRouter.get("/analytics/:id", handleGetURLAnalytics);

export default urlRouter;
