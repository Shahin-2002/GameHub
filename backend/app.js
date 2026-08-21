const express = require("express");
const cookie = require("cookie");
const authRouter = require("./routes/V1/auth");
const usersRouter = require("./routes/V1/user");
const categoryRouter = require("./routes/V1/category");
const cors = require("cors");
const path = require("path");
const catalogRouter = require("./routes/V1/catalog");
const gameRequestRouter = require("./routes/V1/game-request");
const commentRouter = require("./routes/V1/comment");
const analyticsRouter = require("./routes/V1/analytics");
const httpLogger = require("./middlewares/httpLogger");

const app = express();

app.use(httpLogger);

app.use(
  "/games/covers",
  express.static(path.join(__dirname, "public", "games", "covers"))
);

// تنظیم CORS با قابلیت ارسال کوکی و Credential
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
  })
);

// پارسر کوکی
app.use((req, res, next) => {
  req.cookies = req.headers.cookie ? cookie.parse(req.headers.cookie) : {};
  next();
});

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use("/v1/auth", authRouter);
app.use("/v1/users", usersRouter);
app.use("/v1/categories", categoryRouter);
app.use("/v1/catalog", catalogRouter);
app.use("/v1/game-requests", gameRequestRouter);
app.use("/v1/comments", commentRouter);
app.use("/v1/analytics", analyticsRouter);

module.exports = app;
