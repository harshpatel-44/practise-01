import express from "express";
import {
  handleGenerateShortUrl,
  handleGetURL,
  handleGetURLAnalytics,
  handleGetAllUrls,
  handleDeleteUrl,
} from "../controllers/urlControllers.js";

const urlRouter = express.Router();

urlRouter.post("/", handleGenerateShortUrl);
urlRouter.get("/", handleGetAllUrls);
urlRouter.get("/analytics/:id", handleGetURLAnalytics);
urlRouter.get("/:id", handleGetURL);
urlRouter.delete("/:id", handleDeleteUrl);

export default urlRouter;
