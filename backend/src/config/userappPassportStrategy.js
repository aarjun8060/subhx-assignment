/**
 * @description : exports authentication strategy for userapp using passport.js
 */

import { Strategy, ExtractJwt } from "passport-jwt";
import { JWT } from "../constants.js";
import { User } from "../models/user.model.js";
import { dbServiceFindOne } from "../db/dbServices.js";
import getRedisClient from "./redis.js";

export const userappPassportStrategy = (passport) => {
  const options = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: JWT.USERAPP_SECRET,
    passReqToCallback: true,
  };

  passport.use(
    "userapp-rule",
    new Strategy(options, async (req, payload, done) => {
      try {
        const token = ExtractJwt.fromAuthHeaderAsBearerToken()(req);

        if (token) {
          const redis = getRedisClient();
          const isBlacklisted = await redis.get(`blacklist:${token}`);
          if (isBlacklisted) {
            return done(null, false, { message: "Token has been revoked" });
          }
        }

        const result = await dbServiceFindOne(User, {
          _id: payload._id,
          isActive: true,
          isDeleted: false,
        });

        if (result) {
          const userJson = result.toJSON();
          return done(null, userJson);
        }

        return done(null, false, { message: "User not found" });
      } catch (error) {
        return done(error, false);
      }
    })
  );
};
