/**
 * @description : Authentication service — register, login, refresh, logout
 */

import jwt from "jsonwebtoken";
import dayjs from "dayjs";
import { JWT, USER_TYPES } from "../constants.js";
import getRedisClient from "../config/redis.js";
import { User } from "../models/user.model.js";
import { UserTokens } from "../models/userToken.model.js";
import {
  dbServiceCreate,
  dbServiceFindOne,
  dbServiceUpdateOne,
  dbServiceUpdateMany,
} from "../db/dbServices.js";
import { validateParamsWithJoi } from "../utils/validateRequest.js";
import { schemaKeys } from "../utils/validation/userValidation.js";
import * as common from "../utils/common.js";

const redis = () => getRedisClient();

const REFRESH_TTL_SECONDS = 7 * 24 * 60 * 60;

const generateAccessToken = (user) => {
  return jwt.sign(
    { _id: user._id || user.id, email: user.email, name: user.name },
    JWT.USERAPP_SECRET,
    { expiresIn: JWT.ACCESS_EXPIRES_IN }
  );
};

const generateRefreshToken = (user) => {
  return jwt.sign(
    { _id: user._id || user.id, type: "refresh" },
    JWT.REFRESH_SECRET,
    { expiresIn: JWT.REFRESH_EXPIRES_IN }
  );
};

export const registerUser = async (body) => {
  const validateRequest = validateParamsWithJoi(body, schemaKeys);
  if (!validateRequest.isValid) {
    return { flag: true, data: validateRequest.message };
  }

  const { name, email, password } = body;

  if (!name || !email || !password) {
    return { flag: true, data: "Name, email and password are required" };
  }

  const checkUnique = await common.checkUniqueFieldsInDatabase(
    User,
    ["email"],
    { email },
    "REGISTER"
  );

  if (checkUnique.isDuplicate) {
    return { flag: true, data: `${checkUnique.value} already exists` };
  }

  const user = await dbServiceCreate(User, {
    name,
    email,
    password,
    userType: USER_TYPES.User,
  });

  return { flag: false, data: user };
};

export const loginUser = async (email, password) => {
  const user = await dbServiceFindOne(User, {
    email,
    isActive: true,
    isDeleted: false,
  });

  if (!user) {
    return { flag: true, data: "Invalid credentials" };
  }

  const isPasswordMatch = await user.isPasswordMatch(password);
  if (!isPasswordMatch) {
    return { flag: true, data: "Invalid credentials" };
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  await redis().set(`refresh:${user._id}`, refreshToken, {
    ex: REFRESH_TTL_SECONDS,
  });

  await dbServiceUpdateMany(
    UserTokens,
    { userId: user.id, isTokenExpired: false, refreshToken: { $ne: null } },
    { isTokenExpired: true, refreshToken: null }
  );

  const expire = dayjs().add(15, "minute").toISOString();
  await dbServiceCreate(UserTokens, {
    userId: user.id,
    token: accessToken,
    tokenExpiredTime: expire,
    refreshToken: refreshToken,
    refreshTokenExpiredTime: dayjs().add(7, "day").toISOString(),
  });

  const userData = user.toJSON();
  return {
    flag: false,
    data: { user: userData, accessToken, refreshToken },
  };
};

export const refreshTokens = async (refreshToken) => {
  if (!refreshToken) {
    return { flag: true, data: "Refresh token required" };
  }

  let decoded;
  try {
    decoded = jwt.verify(refreshToken, JWT.REFRESH_SECRET);
  } catch {
    return { flag: true, data: "Invalid or expired refresh token" };
  }

  const storedToken = await redis().get(`refresh:${decoded._id}`);
  if (!storedToken || storedToken !== refreshToken) {
    return { flag: true, data: "Refresh token revoked or expired" };
  }

  const user = await dbServiceFindOne(User, {
    _id: decoded._id,
    isActive: true,
    isDeleted: false,
  });

  if (!user) {
    return { flag: true, data: "User not found" };
  }

  const accessToken = generateAccessToken(user);
  const expire = dayjs().add(15, "minute").toISOString();

  const updatedToken = await dbServiceUpdateOne(
    UserTokens,
    { refreshToken, isTokenExpired: false, isDeleted: false },
    {
      token: accessToken,
      tokenExpiredTime: expire,
    }
  );

  if (!updatedToken) {
    await dbServiceCreate(UserTokens, {
      userId: user.id,
      token: accessToken,
      tokenExpiredTime: expire,
      refreshToken,
      refreshTokenExpiredTime: dayjs().add(7, "day").toISOString(),
    });
  }

  return {
    flag: false,
    data: { accessToken, user: user.toJSON() },
  };
};

export const logoutUser = async (userId, accessToken, refreshToken) => {
  await redis().del(`refresh:${userId}`);

  if (accessToken) {
    try {
      const decoded = jwt.decode(accessToken);
      if (decoded?.exp) {
        const ttl = decoded.exp - Math.floor(Date.now() / 1000);
        if (ttl > 0) {
          await redis().set(`blacklist:${accessToken}`, "1", { ex: ttl });
        }
      }
    } catch {
      // ignore decode errors
    }
  }

  if (refreshToken) {
    await dbServiceUpdateOne(
      UserTokens,
      { refreshToken },
      { isTokenExpired: true, refreshToken: null }
    );
  } else if (accessToken) {
    await dbServiceUpdateOne(
      UserTokens,
      { token: accessToken },
      { isTokenExpired: true }
    );
  }

  return { flag: false };
};
