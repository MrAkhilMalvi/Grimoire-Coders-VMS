const express = require("express");
const logger = require("morgan");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const compress = require("compression");
const methodOverride = require("method-override");
const { status } = require("http-status");
const  morgan = require("morgan");
const expressWinston = require("express-winston");
const { isCelebrateError } = require('celebrate');
const helmet = require("helmet");
const { loggers } = require("./winston");
const routes = require("../server/routes/index");
const APIError = require("../server/helpers/APIError");
const noCache = require('nocache');
const cors = require('cors');

const app = express();



const isDev = process.env.NODE_ENV !== "production";

if (isDev) {
  app.use(morgan("dev"));
}

// Enable CORS
app.use(
  cors({
    origin: ["http://localhost:8080","http://192.168.0.66:8080"],
    methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
    credentials: true
  })
);

if (!isDev) {
  app.set("trust proxy", 1);
}

// Parse request body
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(compress());
app.use(methodOverride());

// Security headers
app.use(
  helmet({
    frameguard: { action: "deny" }
  })
);

app.use(noCache());


app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// Routes
app.use("/api", routes);

// Celebrate validation error handler
app.use((err, req, res, next) => {
  console.log(err);

  if (isCelebrateError(err)) {
    const errorMessages = [];

    for (const [segment, joiError] of err.details.entries()) {
      const segmentMessages = joiError.details.map((detail) => detail.message);
      errorMessages.push(...segmentMessages);
    }

    const unifiedErrorMessage = errorMessages.join(". ");
    const error = new APIError(unifiedErrorMessage, 400, true);
    return next(error);
  }

  if (!(err instanceof APIError)) {
    const apiError = new APIError(err.message, err.status || 500, err.isPublic || false);
    return next(apiError);
  }

  return next(err);
});

// 404 handler
app.use((req, res, next) => {
  const err = new APIError("API not found", status.NOT_FOUND);
  console.log("404 error");
  return next(err);
});

// Winston error logging (skip in test environment)
if (app.get("env") !== "test") {
  app.use(
    expressWinston.errorLogger({
      winstonInstance: loggers,
      msg:
        '{method:{{req.method}},url:{{req.url}},userId:{{req.user?req.user.id:null}},userAgent:{{req.headers["user-agent"]}},statusCode:{{res.statusCode}},responseTime:{{res.responseTime}}ms,remoteAddress:{{req.headers["x-forwarded-for"]?req.headers["x-forwarded-for"]:req.connection.remoteAddress}}}',
      colorStatus: true
    })
  );
}

// Final error handler
app.use((err, req, res, next) => {
  let errorResponse = {
    success: false,
    message: err.isPublic ? err.message : "Something Went wrong. Please try again!",
    stack: app.get("env") === "development" ? err.stack : {}
  };

  if (err.isDialog) {
    errorResponse.isDialog = true;
  }

  res.status(err.status || 500).json(errorResponse);
});



module.exports = app ;
