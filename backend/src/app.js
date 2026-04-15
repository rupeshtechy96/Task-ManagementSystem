const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const routes = require("./routes");
const swaggerDocs = require("./docs/swagger");
const { CLIENT_URL } = require("./config/env");
const { notFound, globalErrorHandler } = require("./middlewares/error.middleware");

const app = express();

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Management System API is running",
  });
});

app.use("/api/v1", routes);

swaggerDocs(app);

app.use(notFound);
app.use(globalErrorHandler);

module.exports = app;