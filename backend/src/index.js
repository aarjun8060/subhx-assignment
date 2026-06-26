import dotenv from "dotenv";
import connectDB from "./db/index.js";
import { app } from "./app.js";
import { logger } from "./utils/logger.js";

dotenv.config({ path: "./.env" });

const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      logger.info(`Server running at http://localhost:${port}`);
      logger.info(`Health check at http://localhost:${port}/health`);
    });
  })
  .catch((error) => {
    logger.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  });
