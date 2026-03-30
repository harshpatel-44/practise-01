import { Server } from "socket.io";
import path from "path";
import express from "express";

const socketConnection = (server, app) => {
    const io = new Server(server);
    console.log(io);
  io.on("connection", (socket) => {
    console.log("User has been connected");

    socket.on("disconnect", () => {
      console.log("user disconnected");
    });

    socket.on("user-message", (message) => {
      console.log(message);
      io.emit("messages", message);
    });
  });
  app.use(express.static(path.resolve("./public")));

  app.get("/", (req, res) => {
    return res.sendFile(path.resolve("./public/index.html"));
  });
};

export default socketConnection;
