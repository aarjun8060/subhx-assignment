/**
 * auth.middlewares.js
 * @description :: middleware that checks authentication and authorization of user
 */

import passport from "passport";
import { USER_TYPE_LABELS } from "../constants.js";
import { dbServiceFindOne } from "../db/dbServices.js";
import { UserTokens } from "../models/userToken.model.js";

const verifyCallback = (req, resolve, reject) => async (error, user, info) => {
  if (error || info || !user) {
    return reject(info?.message || error?.message || "Unauthorized User");
  }

  if (!user.isActive || user.isDeleted) {
    return reject("User is deactivated");
  }

  const authHeader = req.headers.authorization;
  const token = authHeader?.replace("Bearer ", "");

  if (token) {
    const userToken = await dbServiceFindOne(UserTokens, {
      token,
      userId: user.id,
    });

    if (!userToken) {
      return reject("Token not found");
    }

    if (userToken.isTokenExpired) {
      return reject("Token is expired");
    }
  }

  req.user = user;
  req.token = token;
  resolve();
};

/**
 * Passport JWT authentication middleware
 */
export const authenticateToken = async (req, res, next) => {
  return new Promise((resolve, reject) => {
    passport.authenticate(
      "userapp-rule",
      { session: false },
      verifyCallback(req, resolve, reject)
    )(req, res, next);
  })
    .then(() => next())
    .catch((error) => {
      return res.unAuthorized({ message: error });
    });
};

/**
 * Role-based authorization middleware
 * @param {Array<string>} roles - allowed role labels e.g. ['Admin', 'Manager']
 */
export const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.unAuthorized({ message: "Authentication required" });
    }

    const userRole = USER_TYPE_LABELS[req.user.userType] || "Employee";

    if (roles && !roles.includes(userRole)) {
      return res.unAuthorized({ message: "Insufficient permissions" });
    }

    next();
  };
};
