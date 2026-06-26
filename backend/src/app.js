import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import passport from "passport";
import { responseHandler } from "./utils/response/responseHandler.js";
import { userappPassportStrategy } from "./config/userappPassportStrategy.js";
import { ipWhitelist } from "./middlewares/ipWhitelist.middleware.js";
import { authRateLimiter } from "./middlewares/rateLimiter.middleware.js";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";
import { morganStream, logger } from "./utils/logger.js";
import userRouter from "./routes/USERAPP/user.routes.js";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);
app.use(morgan("combined", { stream: morganStream }));
app.use(responseHandler);
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());
app.use(ipWhitelist);

app.use(passport.initialize());
userappPassportStrategy(passport);

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "subhx auth server is running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRateLimiter, userRouter);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use(errorHandler);

logger.info("subhx auth server initialized");

export { app };
