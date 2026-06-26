import { Redis } from "@upstash/redis";

let redisClient = null;

export const getRedisClient = () => {
  if (!redisClient) {
    redisClient = Redis.fromEnv();
  }
  return redisClient;
};

export default getRedisClient;
