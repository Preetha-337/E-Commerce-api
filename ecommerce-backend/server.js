
import mongoose from "mongoose";
const { connect } = mongoose;

import { config } from "dotenv";

config({
  path: "./.env",
});

import http from "http";
import * as SocketIO from "socket.io";
import app from "./app.js";const express = require("express");

const app = express();
const server = new http.createServer(app);
app.use(express.json());


app.listen(8000, () => {
  console.log("Server running on port 8000");
});