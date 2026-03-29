import "dotenv/config";
import express from "express";
// import discordInititate from "./connections/discordConnection.js";
import mongooseConnection from "./connections/mongooseConnection.js";
import authMiddleware from "./middlewares/authMiddleware.js";
import authRouter from "./routes/authRoutes.js";
import moviesRouter from "./routes/movieRoutes.js";
import urlRouter from "./routes/urlsRoutes.js";

await mongooseConnection("mongodb://localhost:27017/assessment");
// await discordInititate();
const app = express();
const port = 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/auth", authRouter);
app.use("/uploads", express.static("uploads"));

app.use("/movies", authMiddleware, moviesRouter);
app.use("/urls", authMiddleware, urlRouter);

app.listen(port, () => {
  console.log("app is running on the port" + port);
});
