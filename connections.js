import mongoose from "mongoose";

const mongooseConnection = async (url) => {
  return mongoose
    .connect(url)
    .then((e) => console.log("Mongo connected"))
    .catch((e) => console.log(e));
};

export default mongooseConnection;
