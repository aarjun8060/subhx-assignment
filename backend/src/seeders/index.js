import dotenv from "dotenv";
import connectDB from "../db/index.js";
import { seedUsers } from "./userSeeder.js";
import { logger } from "../utils/logger.js";

dotenv.config({ path: "./.env" });

const run = async () => {
  await connectDB();
  await seedUsers();
  logger.info("User seeding completed");
  process.exit(0);
};

run().catch((err) => {
  logger.error(`Seeding failed: ${err.message}`);
  process.exit(1);
});
