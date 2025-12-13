const express = require("express");
const connectToDatabase = require("../config/database");

const userRouter = require("../Router/UserRouter");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.json());
app.use(cookieParser());

// app.use("/user", userAuth);
app.get("/", (req, res) => {
  res.send("Hello, World!......... This is school management bbbb server");
});

app.use("/user", userRouter);

connectToDatabase();
app.listen(1203, () => {
  console.log("server is listening in port 1203.....");
});
