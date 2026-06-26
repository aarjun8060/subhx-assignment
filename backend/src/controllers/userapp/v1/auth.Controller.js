/**
 * auth.Controller.js
 * @description :: Authentication controller for subhx
 */

import jwt from "jsonwebtoken";
import { LS_KEY, USER_TYPE_LABELS, JWT } from "../../../constants.js";
import { User } from "../../../models/user.model.js";
import { asyncHandler } from "../../../utils/asyncHandler.js";
import { dbServiceFindOne } from "../../../db/dbServices.js";
import {
  loginUser,
  logoutUser,
  refreshTokens,
  registerUser,
} from "../../../services/auth.services.js";
import { isValidObjectId } from "mongoose";


const register = asyncHandler(async (req, res) => {
  const result = await registerUser(req.body);

  if (result.flag) {
    return res.validationError({ message: result.data });
  }

  return res.success({
    data: result.data,
    message: "Registered successfully",
  });
});


const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.badRequest({
      message: "Email and password are required",
    });
  }

  const result = await loginUser(email, password);

  if (result.flag) {
    return res.badRequest({ message: result.data });
  }

  res.cookie(LS_KEY.refresh_token, result.data.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });

  return res.success({
    data: {
      user: result.data.user,
      accessToken: result.data.accessToken,
      refreshToken: result.data.refreshToken,
    },
    message: "Login successful",
  });
});

const getUser = asyncHandler(async (req, res) => {
  if (!req.user?.id) {
    return res.badRequest({ message: "User id is required" });
  }

  if (!isValidObjectId(req.user.id)) {
    return res.validationError({ message: "Invalid user id" });
  }

  const foundUser = await dbServiceFindOne(User, { _id: req.user.id });

  if (!foundUser) {
    return res.recordNotFound({ message: "User not found" });
  }

  const userData = foundUser.toJSON();
  userData.role = USER_TYPE_LABELS[userData.userType] || "Employee";

  return res.success({ data: userData });
});
 
const logout = asyncHandler(async (req, res) => {
  const accessToken =
    req.token || req.headers.authorization?.replace("Bearer ", "");
  const refreshToken = req.cookies[LS_KEY.refresh_token];

  let userId = req.user?.id;

  if (!userId && refreshToken) {
    try {
      const decoded = jwt.verify(refreshToken, JWT.REFRESH_SECRET);
      userId = decoded._id;
    } catch {
      // ignore invalid refresh token
    }
  }

  if (userId) {
    await logoutUser(userId, accessToken, refreshToken);
  }

  res.clearCookie(LS_KEY.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  return res.success({ message: "Logout successful" });
});

const refresh = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies[LS_KEY.refresh_token];

  const result = await refreshTokens(refreshToken);

  if (result.flag) {
    res.clearCookie(LS_KEY.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
    return res.unAuthorized({ message: result.data });
  }

  return res.success({
    data: result.data,
    message: "Token refreshed successfully",
  });
});

export { register, login, logout, getUser, refresh };
