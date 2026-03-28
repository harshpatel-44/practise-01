import express from "express";
import mongooseConnection from "./connections.js";
import moviesRouter from "./routes/movieRoutes.js";
import urlRouter from "./routes/urlsRoutes.js";
import authRouter from "./routes/authRoutes.js";
import authMiddleware from "./middlewares/authMiddleware.js";

await mongooseConnection("mongodb://localhost:27017/assessment");

const app = express();
const port = 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/auth", authRouter);


app.use(authMiddleware);
app.use("/movies", moviesRouter);
app.use("/urls", urlRouter);

app.listen(port, () => {
  console.log("app is running on the port" + port);
});
