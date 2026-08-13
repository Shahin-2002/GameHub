const express = require("express");
const authRouter = require("./routes/V1/auth");
const usersRouter = require("./routes/V1/user");
const categoryRouter = require("./routes/V1/category");
const cors = require("cors");
const path = require("path");
const bodyParser = require("body-parser");
const catalogRouter = require("./routes/V1/catalog");

const app = express();

app.use(
  "/games/covers",
  express.static(path.join(__dirname, "public", "games", "covers"))
);
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());


app.use("/v1/auth", authRouter);
app.use("/v1/users", usersRouter);
app.use("/v1/categories", categoryRouter);
app.use("/v1/catalog", catalogRouter);

module.exports = app;

