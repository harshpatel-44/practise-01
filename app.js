import "dotenv/config";
import cors from "cors";
import express from "express";
import mongooseConnection from "./connections/mongooseConnection.js";
import authMiddleware from "./middlewares/authMiddleware.js";
import authRouter from "./routes/authRoutes.js";
import moviesRouter from "./routes/movieRoutes.js";
import urlRouter from "./routes/urlsRoutes.js";
import { UPLOADS_DIR } from "./utils/paths.js";

await mongooseConnection(process.env.MONGO_URL);

const app = express();

const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/auth", authRouter);
app.use("/uploads", express.static(UPLOADS_DIR));

app.use("/movies", authMiddleware, moviesRouter);
app.use("/urls", authMiddleware, urlRouter);

app.listen(port, () => {
  console.log("app is running on the port" + port);
});
