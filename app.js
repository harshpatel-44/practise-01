import cors from "cors";
import "dotenv/config";
import express from "express";
import { createServer } from "http";
import mongooseConnection from "./connections/mongooseConnection.js";
import authMiddleware from "./middlewares/authMiddleware.js";
import authRouter from "./routes/authRoutes.js";
import moviesRouter from "./routes/movieRoutes.js";
import urlRouter from "./routes/urlsRoutes.js";
import { UPLOADS_DIR } from "./utils/paths.js";
// import socketConnection from "./Socket/socketConnection.js";
const appInitiate = async (process) => {
  await mongooseConnection(process.env.MONGO_URL);

  const app = express();

  const port = process.env.PORT || 8000;

  // const server = createServer(app);

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  // socketConnection(server, app)
  // app.get("/", (req, res) => {
  //   return res.json({
  //     server: `Server is running on the ${process.pid}`,
  //   });
  // });
  app.use("/auth", authRouter);
  app.use("/uploads", express.static(UPLOADS_DIR));
  app.use("/movies", authMiddleware, moviesRouter);
  app.use("/urls", authMiddleware, urlRouter);

  app.listen(port, () => {
    console.log("app is running on the port" + port);
  });
};

export default appInitiate;
