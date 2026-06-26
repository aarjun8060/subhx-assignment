import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import { logger } from "../utils/logger.js";

const connectDB = async () => {
  try {
    const mongoUri =
      process.env.MONGODB_URI && `${process.env.MONGODB_URI}/${DB_NAME}`;
    console.log(mongoUri);
    const connectionInstance = await mongoose.connect(mongoUri);
    logger.info(`MongoDB connected: ${connectionInstance.connection.host}`);
  } catch (error) {
    logger.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
